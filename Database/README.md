# Catering Order Planner — MySQL 8 Database (`Database/`)

Production-oriented, normalized MySQL 8.0+ database scripts designed strictly from the existing Spring Boot backend (`Backend/src/main/java/com/cateringplanner/entity/`).

## Overview

- **Database Name**: `catering_order_planner`
- **Engine**: `InnoDB`
- **Character Set / Collation**: `utf8mb4` / `utf8mb4_unicode_ci`
- **Total Tables**: 8 (`users`, `customers`, `food_categories`, `food_items`, `catering_orders`, `order_items`, `events`, `payments`)
- **Stored Procedures**: 2 (`sp_get_order_payment_summary`, `sp_get_revenue_report`)
- **Views**: 4 (`vw_order_summary`, `vw_popular_food_items`, `vw_customer_summary`, `vw_upcoming_events`)
- **Triggers**: 2 (`trg_order_items_before_insert`, `trg_order_items_before_update`)

> **Important Backend Compatibility Note**:
> `Backend/src/main/resources/application.properties` currently connects to `jdbc:mysql://localhost:3306/catering_planner_db`.
> Because `Backend/` was not modified, update the database name in `application.properties` to `catering_order_planner` when connecting the Spring Boot app to the database created by `Database/01_create_database.sql`.

## Requirements

- MySQL Server **8.0.16+** (required for enforced `CHECK` constraints)
- MySQL Workbench 8.0+ or MySQL CLI (`mysql.exe`)

## SQL Execution Order

Execute the scripts strictly in numeric order:

1. `01_create_database.sql` — Creates `catering_order_planner` with `utf8mb4`
2. `02_create_tables.sql` — Creates all 8 tables with exact backend-matching columns & types
3. `03_primary_foreign_keys.sql` — Adds `PRIMARY KEY`, `AUTO_INCREMENT`, and all `FOREIGN KEY` rules
4. `04_indexes_constraints.sql` — Adds `UNIQUE` constraints, secondary indexes, and `CHECK` constraints
5. `05_stored_procedures.sql` — Adds payment summary and revenue report stored procedures
6. `06_views.sql` — Creates dashboard & reporting views
7. `07_triggers.sql` — Adds `order_items` subtotal integrity triggers
8. `08_seed_reference_data.sql` — Inserts essential `food_categories` reference rows only (no fake customers/orders/payments, no default passwords)

### Running via MySQL CLI (PowerShell)

```powershell
$mysql = "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
$dbDir = "C:/Users/SATHISH/Downloads/Catering-Order-Planner/Database"

& $mysql -u root -p -e "
  source $dbDir/01_create_database.sql;
  source $dbDir/02_create_tables.sql;
  source $dbDir/03_primary_foreign_keys.sql;
  source $dbDir/04_indexes_constraints.sql;
  source $dbDir/05_stored_procedures.sql;
  source $dbDir/06_views.sql;
  source $dbDir/07_triggers.sql;
  source $dbDir/08_seed_reference_data.sql;
"
```

### Running via MySQL Workbench

1. Connect to your local MySQL 8 instance (`localhost:3306`, user `root`).
2. Open and execute each script (`File -> Open SQL Script -> Execute`) in order from `01_create_database.sql` through `08_seed_reference_data.sql`.
3. Refresh the **Schemas** pane and confirm `catering_order_planner` lists all 8 tables, 4 views, and 2 stored procedures.

## Credentials & Spring Boot Connection

Never hardcode or commit real database passwords. Configure environment variables (or `Backend/.env`, which is ignored by Git):

```properties
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
```

In `Backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/catering_order_planner?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}
spring.jpa.hibernate.ddl-auto=validate
```

## Verification Queries

```sql
USE catering_order_planner;

-- 1. Verify all 8 tables exist
SHOW FULL TABLES;

-- 2. Verify foreign keys
SELECT TABLE_NAME, COLUMN_NAME, CONSTRAINT_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'catering_order_planner'
  AND REFERENCED_TABLE_NAME IS NOT NULL
ORDER BY TABLE_NAME, COLUMN_NAME;

-- 3. Verify reference categories seeded
SELECT id, category_name FROM food_categories ORDER BY id;

-- 4. Verify views and stored procedures
SHOW FULL TABLES WHERE Table_type = 'VIEW';
SHOW PROCEDURE STATUS WHERE Db = 'catering_order_planner';
SHOW TRIGGERS;
```

## Testing the Spring Boot Connection

Start the backend from `Backend/` with `DB_PASSWORD` set:

```powershell
cd Backend
mvn spring-boot:run
```

Hibernate (`ddl-auto=validate`) will confirm all 8 tables, columns, and types match the JPA entities on startup.
