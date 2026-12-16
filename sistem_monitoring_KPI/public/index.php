<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/app/Core/AppException.php';
require_once dirname(__DIR__) . '/app/Core/Security.php';

use App\Core\Security;

Security::sendHeaders(false);
Security::startSession();
?><!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#162a4c">
  <meta name="description" content="Portal Resmi Sistem Monitoring Kuliah Praktik Industri — Program Studi Sistem Informasi, Fakultas Teknik, Universitas Sulawesi Barat.">
  <title>SIMON KPI — Sistem Informasi FT UNSULBAR</title>
  <link rel="manifest" href="/manifest.json">
  <link rel="icon" type="image/svg+xml" href="/assets/icon.svg">
  <link rel="apple-touch-icon" href="/assets/icon.svg">
  <link rel="stylesheet" href="/assets/app.css">
  <link rel="stylesheet" href="/assets/motion.css">
</head>
<body>
  <div id="app"></div>
  <div id="modalRoot" aria-live="polite"></div>
  <div id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/motion.js"></script>
  <script src="/assets/app.js"></script>
</body>
</html>
