<?php
/**
 * Careers CV form mailer (Activ8 Asia)
 *
 * Ships in /public/api, so `next build` copies it to /out/api/careers-apply.php.
 * Runs on the cPanel (PHP) host and emails each application with the CV attached.
 *
 * ⚠ CONFIGURE the 3 values below before going live.
 */

// ----------------------------------------------------------------------------------
// Settings
// ----------------------------------------------------------------------------------
$TO_EMAIL      = 'lansakaracharith@gmail.com';      // ⚠ inbox that receives applications
$FROM_EMAIL    = 'no-reply@activ8.asia';     // ⚠ must be an address on this hosting domain
$ALLOWED_HOSTS = ['activ8.asia', 'www.activ8.asia', 'demo.activ8.asia']; // ⚠ sites allowed to post

$MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
$ALLOWED_TYPES  = [
    'pdf'  => ['application/pdf'],
    'doc'  => ['application/msword', 'application/octet-stream', 'application/x-ole-storage', 'application/CDFV2'],
    'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'application/octet-stream'],
];
$RATE_LIMIT  = 5;    // max applications per IP...
$RATE_WINDOW = 3600; // ...per hour

// ----------------------------------------------------------------------------------

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond($code, $payload) {
    http_response_code($code);
    echo json_encode($payload);
    exit;
}

function clean_line($value, $max = 200) {
    // single line, no header injection
    $value = trim(str_replace(["\r", "\n", "%0a", "%0d"], ' ', (string) $value));
    return mb_substr($value, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Only accept posts from our own site
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$originHost = $origin ? parse_url($origin, PHP_URL_HOST) : '';
if ($originHost && !in_array($originHost, $ALLOWED_HOSTS, true)) {
    respond(403, ['ok' => false, 'error' => 'Not allowed.']);
}

// Honeypot: bots fill hidden fields. Pretend it worked.
if (!empty($_POST['website'])) {
    respond(200, ['ok' => true]);
}

// Simple per-IP rate limit
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/a8_careers_' . md5($ip);
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        (array) json_decode((string) @file_get_contents($rateFile), true),
        function ($t) use ($RATE_WINDOW) { return $t > time() - $RATE_WINDOW; }
    );
}
if (count($hits) >= $RATE_LIMIT) {
    respond(429, ['ok' => false, 'error' => 'Too many applications from your connection. Please try again later.']);
}

// Fields
$name     = clean_line($_POST['name'] ?? '', 120);
$email    = clean_line($_POST['email'] ?? '', 160);
$phone    = clean_line($_POST['phone'] ?? '', 40);
$position = clean_line($_POST['position'] ?? '', 160);
$page     = clean_line($_POST['page'] ?? '', 300);
$message  = mb_substr(trim((string) ($_POST['message'] ?? '')), 0, 3000);

if ($name === '' || $position === '') {
    respond(422, ['ok' => false, 'error' => 'Please fill in your name and the position.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);
}
if (!preg_match('/^[+\d][\d\s()-]{6,}$/', $phone)) {
    respond(422, ['ok' => false, 'error' => 'Please enter a valid phone number.']);
}

// CV file
if (empty($_FILES['cv']) || $_FILES['cv']['error'] !== UPLOAD_ERR_OK) {
    respond(422, ['ok' => false, 'error' => 'Please attach your CV (PDF, DOC or DOCX, up to 5 MB).']);
}
$file = $_FILES['cv'];
if ($file['size'] > $MAX_FILE_BYTES) {
    respond(422, ['ok' => false, 'error' => 'Your CV must be 5 MB or smaller.']);
}
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if (!isset($ALLOWED_TYPES[$ext])) {
    respond(422, ['ok' => false, 'error' => 'Please upload your CV as a PDF, DOC or DOCX file.']);
}
$mime = function_exists('finfo_open')
    ? finfo_file(finfo_open(FILEINFO_MIME_TYPE), $file['tmp_name'])
    : 'application/octet-stream';
if (!in_array($mime, $ALLOWED_TYPES[$ext], true)) {
    respond(422, ['ok' => false, 'error' => 'That file does not look like a valid CV document.']);
}

$safeBase = preg_replace('/[^A-Za-z0-9_-]+/', '-', $name) ?: 'applicant';
$attachName = 'CV-' . trim($safeBase, '-') . '.' . $ext;
$attachData = chunk_split(base64_encode((string) file_get_contents($file['tmp_name'])));

// Email
$subject = 'New job application: ' . $position . ' - ' . $name;
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

$text  = "A new application was submitted on the Activ8 Asia careers page.\n\n";
$text .= "Position: {$position}\n";
$text .= "Name:     {$name}\n";
$text .= "Email:    {$email}\n";
$text .= "Phone:    {$phone}\n\n";
$text .= "Message:\n" . ($message !== '' ? $message : '(none)') . "\n\n";
$text .= "Page: {$page}\n";
$text .= 'Sent: ' . gmdate('Y-m-d H:i') . " UTC\n";

$boundary = 'a8_' . md5(uniqid('', true));

$headers  = "From: Activ8 Asia Careers <{$FROM_EMAIL}>\r\n";
$headers .= "Reply-To: {$name} <{$email}>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";

$body  = "--{$boundary}\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $text . "\r\n";
$body .= "--{$boundary}\r\n";
$body .= "Content-Type: {$mime}; name=\"{$attachName}\"\r\n";
$body .= "Content-Transfer-Encoding: base64\r\n";
$body .= "Content-Disposition: attachment; filename=\"{$attachName}\"\r\n\r\n";
$body .= $attachData . "\r\n";
$body .= "--{$boundary}--";

$sent = @mail($TO_EMAIL, $encodedSubject, $body, $headers, '-f' . $FROM_EMAIL);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'We could not send your application right now. Please try again later.']);
}

$hits[] = time();
@file_put_contents($rateFile, json_encode(array_values($hits)));

respond(200, ['ok' => true]);
