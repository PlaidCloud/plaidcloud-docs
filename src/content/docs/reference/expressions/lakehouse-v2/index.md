---
title: Lakehouse v2 Expressions
description: Lakehouse v2 expressions based on StarRocks 4.1 SQL functions with SQLAlchemy references.
sidebar:
  label: Lakehouse v2
---

Lakehouse v2 is built on [StarRocks](https://www.starrocks.io/) 4.1. For each function below, this site provides PlaidCloud-flavored syntax and examples; for the canonical upstream reference (with all edge cases and argument variants), see the **[StarRocks SQL function reference](https://docs.starrocks.io/docs/sql-reference/sql-functions/)**.

## Aggregate Functions

- [Aggregate Functions](./01-aggregate-functions) — Calculate summaries like sum, average, count, etc.
- [Percentile Functions](./15-percentile-functions) — Calculate percentile values and manage percentile states

## Scalar Functions

- [Array Functions](./02-array-functions) — Perform array operations
- [Binary Functions](./03-binary-functions) — Convert between binary and string formats
- [Bit Functions](./04-bit-functions) — Perform bitwise operations
- [Bitmap Functions](./05-bitmap-functions) — Perform bitmap operations and manipulations
- [Condition Functions](./06-condition-functions) — Implement conditional logic and case statements
- [Cryptographic Functions](./07-cryptographic-functions) — Encrypt, decrypt, and hash data
- [Date and Time Functions](./08-date-time-functions) — Manipulate and format dates and times
- [Dictionary Functions](./09-dictionary-functions) — Look up values in dictionary tables
- [Hash Functions](./10-hash-functions) — Generate hash values using MurmurHash and xxHash
- [JSON Functions](./11-json-functions) — Create, query, and manipulate JSON data
- [Map Functions](./12-map-functions) — Create and manipulate map data structures
- [Math Functions](./13-math-functions) — Perform calculations and numeric operations
- [Pattern Matching Functions](./14-pattern-matching-functions) — Match strings with LIKE and regular expressions
- [Scalar Functions (HLL)](./16-scalar-functions) — HyperLogLog cardinality estimation functions
- [Spatial Functions](./17-spatial-functions) — Handle and manipulate geospatial data
- [String Functions](./18-string-functions) — Manipulate strings and perform text operations
- [Struct Functions](./19-struct-functions) — Create and work with struct data types
- [Variant Functions](./22-variant-functions) — Query and inspect VARIANT data types

## Table Functions

- [Table Functions](./20-table-functions) — Return results in a tabular format

## Utility and Meta Functions

- [Utility Functions](./21-utility-functions) — Access system information and session utilities
- [Meta Functions](./23-meta-functions) — Inspect materialized views, memory, and diagnostics

## Managing the Lakehouse

- [Lakehouse Management](./lakehouse-management/) — run queries, browse the catalog, manage lakehouse catalogs, and monitor compute
