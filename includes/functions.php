<?php
declare(strict_types=1);

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function get_site_base_url(): string
{
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $scheme = $isHttps ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    return $scheme . '://' . $host;
}

function make_breadcrumb_jsonld(string $name, string $path): array
{
    $base = rtrim(get_site_base_url(), '/');
    return [
        '@context' => 'https://schema.org',
        '@type' => 'BreadcrumbList',
        'itemListElement' => [
            ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => $base . '/'],
            ['@type' => 'ListItem', 'position' => 2, 'name' => $name, 'item' => $base . $path],
        ],
    ];
}

function load_cities_gazetteer(): array
{
    $path = __DIR__ . '/../data/cities.json';
    if (!is_file($path)) {
        return [];
    }
    $raw = file_get_contents($path);
    $decoded = json_decode($raw ?: '[]', true);
    return is_array($decoded) ? $decoded : [];
}

function resolve_city_metadata(string $city, string $country): ?array
{
    $cities = load_cities_gazetteer();
    $cLower = mb_strtolower(trim($city));
    $coLower = mb_strtolower(trim($country));

    foreach ($cities as $item) {
        if (mb_strtolower($item['city']) === $cLower && ($coLower === '' || mb_strtolower($item['country']) === $coLower)) {
            return $item;
        }
    }
    foreach ($cities as $item) {
        if (mb_strtolower($item['country']) === $coLower) {
            return $item;
        }
    }
    return null;
}

function validate_birth_input(array $post): array
{
    $errors = [];
    $name = trim((string)($post['name'] ?? ''));
    $birthDate = trim((string)($post['birth_date'] ?? ''));
    $birthTime = trim((string)($post['birth_time'] ?? ''));
    $unknownTime = !empty($post['unknown_time']);
    $city = trim((string)($post['birth_city'] ?? ''));
    $country = trim((string)($post['birth_country'] ?? ''));
    $timezone = trim((string)($post['birth_timezone'] ?? ''));
    $latRaw = trim((string)($post['birth_lat'] ?? ''));
    $lngRaw = trim((string)($post['birth_lng'] ?? ''));
    $zodiacSystem = ($post['zodiac_system'] ?? 'tropical') === 'sidereal' ? 'sidereal' : 'tropical';
    $houseSystem = in_array(($post['house_system'] ?? 'placidus'), ['placidus', 'whole-sign', 'equal'], true)
        ? $post['house_system']
        : 'placidus';

    if ($birthDate === '' || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $birthDate)) {
        $errors[] = 'Please enter a valid date of birth (YYYY-MM-DD).';
    } else {
        [$y, $m, $d] = array_map('intval', explode('-', $birthDate));
        if (!checkdate($m, $d, $y) || $y < 1800) {
            $errors[] = 'Please enter a valid calendar date between 1800 and today.';
        } elseif ($birthDate > date('Y-m-d')) {
            $errors[] = 'Date of birth cannot be in the future.';
        }
    }

    if (!$unknownTime) {
        if ($birthTime === '' || !preg_match('/^\d{2}:\d{2}$/', $birthTime)) {
            $errors[] = 'Please enter a valid birth time (HH:MM) or check "I don’t know my birth time".';
        } else {
            [$hh, $mm] = array_map('intval', explode(':', $birthTime));
            if ($hh < 0 || $hh > 23 || $mm < 0 || $mm > 59) {
                $errors[] = 'Birth time must be between 00:00 and 23:59.';
            }
        }
    } else {
        $birthTime = '12:00';
    }

    if ($city === '') {
        $errors[] = 'Please enter your birth city.';
    }
    if ($country === '') {
        $errors[] = 'Please select your birth country.';
    }

    // Attempt city coordinate lookup if lat/lng/timezone missing
    if ($timezone === '' || $latRaw === '' || $lngRaw === '') {
        $resolved = resolve_city_metadata($city, $country);
        if ($resolved !== null) {
            if ($timezone === '') $timezone = $resolved['timezone'];
            if ($latRaw === '') $latRaw = (string)$resolved['lat'];
            if ($lngRaw === '') $lngRaw = (string)$resolved['lng'];
        }
    }

    $validTzs = DateTimeZone::listIdentifiers();
    if ($timezone === '' || !in_array($timezone, $validTzs, true)) {
        $errors[] = 'Please select a valid IANA birth time zone.';
    }

    $lat = is_numeric($latRaw) ? (float)$latRaw : NAN;
    $lng = is_numeric($lngRaw) ? (float)$lngRaw : NAN;
    if (is_nan($lat) || $lat < -90 || $lat > 90) {
        $errors[] = 'Please provide a valid latitude between -90 and 90.';
    }
    if (is_nan($lng) || $lng < -180 || $lng > 180) {
        $errors[] = 'Please provide a valid longitude between -180 and 180.';
    }

    return [
        'errors' => $errors,
        'data' => [
            'name' => $name,
            'birth_date' => $birthDate,
            'birth_time' => $birthTime,
            'unknown_time' => $unknownTime,
            'city' => $city,
            'country' => $country,
            'timezone' => $timezone,
            'lat' => $lat,
            'lng' => $lng,
            'zodiac_system' => $zodiacSystem,
            'house_system' => $houseSystem,
        ],
    ];
}
