<?php

declare(strict_types=1);

use OCP\IDBConnection;
use OCP\Server;

/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

$qb = Server::get(IDBConnection::class)->getTypedQueryBuilder();

$qb->selectColumns('a', 'b');
$qb->selectColumns('c');

$qb->selectColumnDistinct('d');
$qb->selectColumnDistinct('e');

$qb->selectAlias('f', 'g');
$qb->selectAlias($qb->func()->lower('h'), 'i');

/** @psalm-check-type-exact $result = \OCP\DB\IResult<'a'|'b'|'c'|'d'|'e'|'g'|'i'> */
$result = $qb->executeQuery();

/** @psalm-check-type-exact $rows = array<'a'|'b'|'c'|'d'|'e'|'g'|'i', mixed>|false */
$rows = $result->fetch(\PDO::FETCH_ASSOC);

/** @psalm-check-type-exact $rows = array<'a'|'b'|'c'|'d'|'e'|'g'|'i', mixed>|false */
$rows = $result->fetchAssociative();

/** @psalm-check-type-exact $rows = list<array<'a'|'b'|'c'|'d'|'e'|'g'|'i', mixed>> */
$rows = $result->fetchAll(\PDO::FETCH_ASSOC);

/** @psalm-check-type-exact $rows = list<array<'a'|'b'|'c'|'d'|'e'|'g'|'i', mixed>> */
$rows = $result->fetchAllAssociative();
