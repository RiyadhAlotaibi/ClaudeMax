---
id: lang-php
title: PHP
category: languages
tags: [php, composer, phpunit, phpstan, pdo, laravel, web]
summary: Write secure modern PHP 8.3+ with Composer, strict types, PDO prepared statements, PHPUnit and PHPStan.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PHP

**Use when:** building or fixing PHP sites, APIs, WordPress plugins or Laravel and Symfony apps on PHP 8.2 or newer.

## Quick start
```bash
# (ask first) install PHP and Composer: winget install PHP.PHP.8.3  /  brew install php composer
composer init
composer require --dev phpunit/phpunit phpstan/phpstan    # (ask first)
php -S 127.0.0.1:8000 -t public          # built-in dev server
vendor/bin/phpunit tests
vendor/bin/phpstan analyse src --level=8
php -l src/Order.php                     # syntax check
```

## Snippet
```php
<?php
declare(strict_types=1);

enum Status: string { case Paid = 'paid'; case Pending = 'pending'; }

final class OrderRepo
{
    public function __construct(private readonly PDO $db) {}

    public function byCustomer(int $customerId, Status $status): array
    {
        $stmt = $this->db->prepare(
            'SELECT id, total FROM orders WHERE customer_id = :cid AND status = :st'
        );
        $stmt->execute(['cid' => $customerId, 'st' => $status->value]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}

$pdo = new PDO('mysql:host=127.0.0.1;dbname=shop;charset=utf8mb4', 'app', getenv('DB_PASS'), [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_EMULATE_PREPARES => false,
]);
echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
```

## Core moves
- Start every file with `declare(strict_types=1);` and type every parameter and return.
- PSR-4 autoload via `composer.json` `"autoload": {"psr-4": {"App\\": "src/"}}`, then `composer dump-autoload`.
- Database access only through PDO prepared statements or the framework query builder.
- Passwords: `password_hash($p, PASSWORD_DEFAULT)` and `password_verify`.
- Escape output with `htmlspecialchars(..., ENT_QUOTES, 'UTF-8')` or Blade/Twig auto-escaping.
- Use enums, readonly properties, `match`, named arguments and first-class callables (`strlen(...)`).
- Format with `php-cs-fixer fix` or Laravel Pint.

## Pitfalls
- String-concatenated SQL is injectable; bind parameters every time.
- `display_errors=On` in production leaks paths and secrets; log errors instead.
- Loose `==` compares surprisingly (`"1e3" == "1000"` is true); use `===`.
- Forgetting `session_regenerate_id(true)` after login allows session fixation.
- `utf8` in MySQL is 3-byte; use `utf8mb4` for emoji and full Unicode.

## Done when
- [ ] `vendor/bin/phpunit` passes and `phpstan --level=8` is clean on changed files.
- [ ] No raw SQL built from request data; all output is escaped.
- [ ] `composer.lock` committed; `composer audit` shows no known vulnerabilities.
- [ ] Production `php.ini` has `display_errors=Off`, `expose_php=Off`.
