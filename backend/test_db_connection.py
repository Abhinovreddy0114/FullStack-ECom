import pymysql

try:
    connection = pymysql.connect(
        host='localhost',
        user='root',
        password='Abhinov@1289',
        database='ecommerce_db',
        port=3306,
        cursorclass=pymysql.cursors.DictCursor
    )
    print("SUCCESS: Connected to database!")
    connection.close()
except Exception as e:
    print(f"FAILURE: {e}")
