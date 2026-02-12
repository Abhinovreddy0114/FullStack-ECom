import pymysql

config = {
    'host': 'localhost',
    'user': 'root',
    'password': 'Abhinov@1289',
    'database': 'ecommerce_db',
    'port': 3306,
    'cursorclass': pymysql.cursors.DictCursor
}

print("Resetting database...")

try:
    conn = pymysql.connect(**config)
    with conn.cursor() as cursor:
        cursor.execute("SET FOREIGN_KEY_CHECKS = 0")
        
        cursor.execute("SHOW TABLES")
        tables = [list(x.values())[0] for x in cursor.fetchall()]
        
        for table in tables:
            print(f"Dropping table: {table}")
            cursor.execute(f"DROP TABLE IF EXISTS `{table}`")
            
        cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
    conn.commit()
    print("SUCCESS: Database cleared.")
    conn.close()
except Exception as e:
    print(f"FAILURE: {e}")
