import os
import sys
import json
import sqlite3
import webview
import datetime

def get_entrypoint():
    """
    Returns the absolute path to the HTML entrypoint.
    Handles running in development mode and inside PyInstaller bundle.
    """
    if getattr(sys, 'frozen', False):
        # Running inside the compiled PyInstaller bundle
        # PyInstaller unpacks data to sys._MEIPASS
        base_path = sys._MEIPASS
    else:
        # Running in standard Python development mode
        base_path = os.path.dirname(os.path.abspath(__file__))
        
    return os.path.join(base_path, 'src', 'index.html')

def get_db_path():
    """
    Returns the platform-specific path for the database file.
    Creates parent directories if they don't exist.
    """
    if sys.platform == 'darwin':
        base_dir = os.path.expanduser('~/Library/Application Support/CalcolatoreStampa3D')
    elif sys.platform == 'win32':
        base_dir = os.path.join(os.environ.get('APPDATA', os.path.expanduser('~')), 'CalcolatoreStampa3D')
    else:
        base_dir = os.path.expanduser('~/.config/CalcolatoreStampa3D')
        
    os.makedirs(base_dir, exist_ok=True)
    return os.path.join(base_dir, 'database.db')

def init_db(db_path):
    """
    Initializes database tables if they do not exist.
    Handles schema migrations for newer versions.
    """
    try:
        with sqlite3.connect(db_path) as conn:
            cursor = conn.cursor()
            
            # Key-value settings table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS settings (
                    key TEXT PRIMARY KEY,
                    value TEXT
                )
            ''')
            
            # Spools table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS spools (
                    id TEXT PRIMARY KEY,
                    brand TEXT,
                    material TEXT,
                    weight REAL,
                    cost REAL,
                    link TEXT
                )
            ''')
            
            # Projects history table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS projects (
                    id TEXT PRIMARY KEY,
                    date TEXT,
                    name TEXT,
                    weight REAL,
                    time_hours INTEGER,
                    time_mins INTEGER,
                    time_total_hours REAL,
                    cost_material REAL,
                    cost_hardware REAL,
                    cost_energy REAL,
                    cost_total_production REAL,
                    markup_factor REAL,
                    retail_price REAL,
                    profit REAL,
                    link TEXT,
                    image TEXT
                )
            ''')
            
            # Sales table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS sales (
                    id TEXT PRIMARY KEY,
                    project_id TEXT,
                    date TEXT,
                    name TEXT,
                    image TEXT,
                    production_cost REAL,
                    suggested_price REAL,
                    selling_price REAL,
                    quantity INTEGER DEFAULT 1
                )
            ''')

            # Prints table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS prints (
                    id TEXT PRIMARY KEY,
                    project_id TEXT,
                    name TEXT,
                    color TEXT,
                    quantity INTEGER DEFAULT 1,
                    production_cost REAL,
                    retail_price REAL,
                    image TEXT
                )
            ''')

            # Printers table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS printers (
                    id TEXT PRIMARY KEY,
                    name TEXT,
                    cost REAL,
                    lifetime REAL,
                    power REAL
                )
            ''')

            # Migration: add remaining_weight to spools
            cursor.execute("PRAGMA table_info(spools)")
            spool_cols = [c[1] for c in cursor.fetchall()]
            if 'remaining_weight' not in spool_cols:
                cursor.execute("ALTER TABLE spools ADD COLUMN remaining_weight REAL")
                # Initialize remaining_weight to weight for existing spools
                cursor.execute("UPDATE spools SET remaining_weight = weight")
            if 'color' not in spool_cols:
                cursor.execute("ALTER TABLE spools ADD COLUMN color TEXT")
            if 'quantity' not in spool_cols:
                cursor.execute("ALTER TABLE spools ADD COLUMN quantity INTEGER DEFAULT 1")
                cursor.execute("UPDATE spools SET quantity = 1")

            # Migration: add spool_id and printer_id to projects
            cursor.execute("PRAGMA table_info(projects)")
            project_cols = [c[1] for c in cursor.fetchall()]
            if 'spool_id' not in project_cols:
                cursor.execute("ALTER TABLE projects ADD COLUMN spool_id TEXT")
            if 'printer_id' not in project_cols:
                cursor.execute("ALTER TABLE projects ADD COLUMN printer_id TEXT")

            # Seed default printer if none exists
            cursor.execute("SELECT COUNT(*) FROM printers")
            if cursor.fetchone()[0] == 0:
                cursor.execute("""
                    INSERT INTO printers (id, name, cost, lifetime, power)
                    VALUES ('printer_default', 'Stampante Predefinita', 500.0, 5000.0, 150.0)
                """)
            
            conn.commit()
    except Exception as e:
        print(f"Failed to initialize database: {e}", file=sys.stderr)

class Api:
    def __init__(self, db_path):
        self.db_path = db_path
        self.window = None
        
    def set_window(self, window):
        self.window = window
        
    def get_settings(self):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT value FROM settings WHERE key = 'app_settings'")
                row = cursor.fetchone()
                if row:
                    return json.loads(row[0])
        except Exception as e:
            print(f"Error getting settings: {e}", file=sys.stderr)
        return None

    def save_settings(self, settings_dict):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute(
                    "INSERT OR REPLACE INTO settings (key, value) VALUES ('app_settings', ?)",
                    (json.dumps(settings_dict),)
                )
                conn.commit()
                return True
        except Exception as e:
            print(f"Error saving settings: {e}", file=sys.stderr)
            return False

    def get_spools(self):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT id, brand, material, weight, cost, link, remaining_weight, color, quantity FROM spools")
                rows = cursor.fetchall()
                return [
                    {
                        "id": r[0],
                        "brand": r[1],
                        "material": r[2],
                        "weight": r[3],
                        "cost": r[4],
                        "link": r[5],
                        "remainingWeight": r[6] if r[6] is not None else r[3],
                        "color": r[7] if r[7] is not None else "",
                        "quantity": r[8] if r[8] is not None else 1
                    } for r in rows
                ]
        except Exception as e:
            print(f"Error getting spools: {e}", file=sys.stderr)
            return []

    def add_spool(self, spool):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT remaining_weight FROM spools WHERE id = ?", (spool['id'],))
                row = cursor.fetchone()
                remaining = spool.get('remainingWeight')
                if remaining is None:
                    remaining = row[0] if row else spool['weight']

                cursor.execute("""
                    INSERT OR REPLACE INTO spools (id, brand, material, weight, cost, link, remaining_weight, color, quantity)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    spool['id'],
                    spool['brand'],
                    spool['material'],
                    spool['weight'],
                    spool['cost'],
                    spool.get('link'),
                    remaining,
                    spool.get('color', ''),
                    spool.get('quantity', 1)
                ))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error adding spool: {e}", file=sys.stderr)
            return False

    def update_spool_quantity(self, spool_id, quantity):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute(
                    "UPDATE spools SET quantity = ? WHERE id = ?",
                    (quantity, spool_id)
                )
                conn.commit()
                return True
        except Exception as e:
            print(f"Error updating spool quantity: {e}", file=sys.stderr)
            return False

    def delete_spool(self, spool_id):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("DELETE FROM spools WHERE id = ?", (spool_id,))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error deleting spool: {e}", file=sys.stderr)
            return False

    def get_history(self):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("""
                    SELECT id, date, name, weight, time_hours, time_mins, time_total_hours, 
                           cost_material, cost_hardware, cost_energy, cost_total_production, 
                           markup_factor, retail_price, profit, link, image, spool_id, printer_id
                    FROM projects
                """)
                rows = cursor.fetchall()
                history = []
                for r in rows:
                    history.append({
                        "id": r[0],
                        "date": r[1],
                        "name": r[2],
                        "weight": r[3],
                        "timeHours": r[4],
                        "timeMins": r[5],
                        "timeTotalHours": r[6],
                        "costs": {
                            "material": r[7],
                            "hardware": r[8],
                            "energy": r[9],
                            "totalProduction": r[10]
                        },
                        "markupFactor": r[11],
                        "retailPrice": r[12],
                        "profit": r[13],
                        "link": r[14],
                        "image": r[15],
                        "spoolId": r[16],
                        "printerId": r[17]
                    })
                return history
        except Exception as e:
            print(f"Error getting history: {e}", file=sys.stderr)
            return []

    def add_project(self, project):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                
                # Spool remaining weight update logic
                cursor.execute("SELECT weight, spool_id FROM projects WHERE id = ?", (project['id'],))
                old_row = cursor.fetchone()
                
                new_spool_id = project.get('spoolId')
                new_weight = project['weight']
                
                if old_row:
                    old_weight, old_spool_id = old_row
                    if old_spool_id and old_spool_id not in ('default', 'custom'):
                        cursor.execute("UPDATE spools SET remaining_weight = remaining_weight + ? WHERE id = ?", (old_weight, old_spool_id))
                
                if new_spool_id and new_spool_id not in ('default', 'custom'):
                    cursor.execute("UPDATE spools SET remaining_weight = remaining_weight - ? WHERE id = ?", (new_weight, new_spool_id))

                cursor.execute("""
                    INSERT OR REPLACE INTO projects (
                        id, date, name, weight, time_hours, time_mins, time_total_hours, 
                        cost_material, cost_hardware, cost_energy, cost_total_production, 
                        markup_factor, retail_price, profit, link, image, spool_id, printer_id
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    project['id'],
                    project['date'],
                    project['name'],
                    new_weight,
                    project['timeHours'],
                    project['timeMins'],
                    project['timeTotalHours'],
                    project['costs']['material'],
                    project['costs']['hardware'],
                    project['costs']['energy'],
                    project['costs']['totalProduction'],
                    project['markupFactor'],
                    project['retailPrice'],
                    project['profit'],
                    project.get('link'),
                    project.get('image'),
                    new_spool_id,
                    project.get('printerId')
                ))
                
                # Update any existing sale referencing this project
                cursor.execute("""
                    UPDATE sales 
                    SET name = ?, image = ?, production_cost = ?, suggested_price = ?
                    WHERE project_id = ?
                """, (
                    project['name'],
                    project.get('image'),
                    project['costs']['totalProduction'],
                    project['retailPrice'],
                    project['id']
                ))

                # Update any existing print referencing this project
                cursor.execute("""
                    UPDATE prints 
                    SET name = ?, image = ?, production_cost = ?, retail_price = ?
                    WHERE project_id = ?
                """, (
                    project['name'],
                    project.get('image'),
                    project['costs']['totalProduction'],
                    project['retailPrice'],
                    project['id']
                ))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error adding project: {e}", file=sys.stderr)
            return False

    def delete_project(self, project_id):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT weight, spool_id FROM projects WHERE id = ?", (project_id,))
                row = cursor.fetchone()
                if row:
                    weight, spool_id = row
                    if spool_id and spool_id not in ('default', 'custom'):
                        cursor.execute("UPDATE spools SET remaining_weight = remaining_weight + ? WHERE id = ?", (weight, spool_id))
                
                cursor.execute("DELETE FROM projects WHERE id = ?", (project_id,))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error deleting project: {e}", file=sys.stderr)
            return False

    # ----- Printer Management Methods -----

    def get_printers(self):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT id, name, cost, lifetime, power FROM printers")
                rows = cursor.fetchall()
                return [
                    {
                        "id": r[0],
                        "name": r[1],
                        "cost": r[2],
                        "lifetime": r[3],
                        "power": r[4]
                    } for r in rows
                ]
        except Exception as e:
            print(f"Error getting printers: {e}", file=sys.stderr)
            return []

    def add_printer(self, printer):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("""
                    INSERT OR REPLACE INTO printers (id, name, cost, lifetime, power)
                    VALUES (?, ?, ?, ?, ?)
                """, (printer['id'], printer['name'], printer['cost'], printer['lifetime'], printer['power']))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error adding printer: {e}", file=sys.stderr)
            return False

    def delete_printer(self, printer_id):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("DELETE FROM printers WHERE id = ?", (printer_id,))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error deleting printer: {e}", file=sys.stderr)
            return False

    # ----- Export Methods -----

    def export_sales_csv(self, month_filter=None):
        try:
            if not self.window:
                return {"success": False, "error": "Internal Error: Window object not initialized."}
                
            file_types = ('CSV files (*.csv)', 'All files (*.*)')
            if month_filter and month_filter != 'all':
                default_filename = f"report_vendite_{month_filter}.csv"
            else:
                default_filename = f"report_vendite_{datetime.date.today().strftime('%Y-%m-%d')}.csv"
            
            file_path_tuple = self.window.create_file_dialog(
                dialog_type=webview.SAVE_DIALOG,
                file_types=file_types,
                save_filename=default_filename
            )
            
            if not file_path_tuple:
                return {"success": False, "cancelled": True}
                
            file_path = file_path_tuple[0] if isinstance(file_path_tuple, tuple) else file_path_tuple
            if not file_path:
                return {"success": False, "cancelled": True}
                
            if not file_path.lower().endswith('.csv'):
                file_path += '.csv'
                
            sales_list = self.get_sales()
            if not sales_list:
                return {"success": False, "error": "Nessuna vendita registrata da esportare."}
                
            if month_filter and month_filter != 'all':
                sales_list = [s for s in sales_list if s.get('date', '').startswith(month_filter)]
                if not sales_list:
                    return {"success": False, "error": f"Nessuna vendita registrata per il periodo selezionato ({month_filter})."}
                
            import csv
            with open(file_path, 'w', newline='', encoding='utf-8') as f:
                writer = csv.writer(f, delimiter=';')
                writer.writerow([
                    'ID Vendita', 'Progetto', 'Data Vendita', 'Qta', 
                    'Costo Unitario (€)', 'Costo Totale (€)', 
                    'Prezzo Unitario (€)', 'Ricavo Totale (€)', 'Profitto Netto (€)'
                ])
                
                for s in sales_list:
                    qty = s['quantity']
                    prod_cost = s['productionCost']
                    sell_price = s['sellingPrice']
                    tot_prod_cost = prod_cost * qty
                    tot_revenue = sell_price * qty
                    net_profit = tot_revenue - tot_prod_cost
                    
                    writer.writerow([
                        s['id'],
                        s['name'],
                        s['date'],
                        qty,
                        f"{prod_cost:.2f}".replace('.', ','),
                        f"{tot_prod_cost:.2f}".replace('.', ','),
                        f"{sell_price:.2f}".replace('.', ','),
                        f"{tot_revenue:.2f}".replace('.', ','),
                        f"{net_profit:.2f}".replace('.', ',')
                    ])
                    
            return {"success": True, "path": file_path}
        except Exception as e:
            print(f"Error exporting sales CSV: {e}", file=sys.stderr)
            return {"success": False, "error": str(e)}

    # ----- Sales Methods -----

    def get_sales(self):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("""
                    SELECT id, project_id, date, name, image,
                           production_cost, suggested_price, selling_price, quantity
                    FROM sales
                """)
                rows = cursor.fetchall()
                return [
                    {
                        "id": r[0],
                        "projectId": r[1],
                        "date": r[2],
                        "name": r[3],
                        "image": r[4],
                        "productionCost": r[5],
                        "suggestedPrice": r[6],
                        "sellingPrice": r[7],
                        "quantity": r[8]
                    } for r in rows
                ]
        except Exception as e:
            print(f"Error getting sales: {e}", file=sys.stderr)
            return []

    def add_sale(self, sale):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("""
                    INSERT OR REPLACE INTO sales (
                        id, project_id, date, name, image,
                        production_cost, suggested_price, selling_price, quantity
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    sale['id'],
                    sale.get('projectId'),
                    sale['date'],
                    sale['name'],
                    sale.get('image'),
                    sale['productionCost'],
                    sale['suggestedPrice'],
                    sale['sellingPrice'],
                    sale.get('quantity', 1)
                ))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error adding sale: {e}", file=sys.stderr)
            return False

    def update_sale_price(self, sale_id, new_price):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute(
                    "UPDATE sales SET selling_price = ? WHERE id = ?",
                    (new_price, sale_id)
                )
                conn.commit()
                return True
        except Exception as e:
            print(f"Error updating sale price: {e}", file=sys.stderr)
            return False

    def delete_sale(self, sale_id):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("DELETE FROM sales WHERE id = ?", (sale_id,))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error deleting sale: {e}", file=sys.stderr)
            return False

    # ----- Prints Management Methods -----

    def get_prints(self):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT id, project_id, name, color, quantity, production_cost, retail_price, image FROM prints")
                rows = cursor.fetchall()
                return [
                    {
                        "id": r[0],
                        "projectId": r[1],
                        "name": r[2],
                        "color": r[3],
                        "quantity": r[4],
                        "productionCost": r[5],
                        "retailPrice": r[6],
                        "image": r[7]
                    } for r in rows
                ]
        except Exception as e:
            print(f"Error getting prints: {e}", file=sys.stderr)
            return []

    def add_print(self, print_item):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("""
                    INSERT OR REPLACE INTO prints (id, project_id, name, color, quantity, production_cost, retail_price, image)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    print_item['id'],
                    print_item.get('projectId'),
                    print_item['name'],
                    print_item['color'],
                    print_item['quantity'],
                    print_item.get('productionCost', 0.0),
                    print_item.get('retailPrice', 0.0),
                    print_item.get('image')
                ))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error adding print: {e}", file=sys.stderr)
            return False

    def update_print_quantity(self, print_id, quantity):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute(
                    "UPDATE prints SET quantity = ? WHERE id = ?",
                    (quantity, print_id)
                )
                conn.commit()
                return True
        except Exception as e:
            print(f"Error updating print quantity: {e}", file=sys.stderr)
            return False

    def delete_print(self, print_id):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("DELETE FROM prints WHERE id = ?", (print_id,))
                conn.commit()
                return True
        except Exception as e:
            print(f"Error deleting print: {e}", file=sys.stderr)
            return False

    def export_database(self, data):
        try:
            if not self.window:
                return {"success": False, "error": "Internal Error: Window object not initialized in API."}
            
            file_types = ('JSON files (*.json)', 'All files (*.*)')
            default_filename = "3d_cost_backup.json"
            
            # Show save file dialog
            file_path_tuple = self.window.create_file_dialog(
                dialog_type=webview.SAVE_DIALOG,
                file_types=file_types,
                save_filename=default_filename
            )
            
            if not file_path_tuple:
                # Cancelled by user
                return {"success": False, "cancelled": True}
                
            file_path = file_path_tuple[0] if isinstance(file_path_tuple, tuple) else file_path_tuple
            if not file_path:
                return {"success": False, "cancelled": True}
                
            # Ensure it has .json extension
            if not file_path.lower().endswith('.json'):
                file_path += '.json'
                
            # Write JSON data to the file
            with open(file_path, 'w', encoding='utf-8') as f:
                json.dump(data, f, indent=2, ensure_ascii=False)
                
            return {"success": True, "path": file_path}
        except Exception as e:
            print(f"Error exporting database: {e}", file=sys.stderr)
            return {"success": False, "error": str(e)}

    def reset_database(self):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("DELETE FROM projects")
                cursor.execute("DELETE FROM sales")
                cursor.execute("DELETE FROM spools")
                cursor.execute("DELETE FROM printers")
                cursor.execute("DELETE FROM settings")
                cursor.execute("DELETE FROM prints")
                conn.commit()
            return {"success": True}
        except Exception as e:
            print(f"Error resetting database: {e}", file=sys.stderr)
            return {"success": False, "error": str(e)}

    def import_database(self):
        try:
            if not self.window:
                return {"success": False, "error": "Internal Error: Window object not initialized in API."}
                
            file_types = ('JSON files (*.json)', 'All files (*.*)')
            file_path_tuple = self.window.create_file_dialog(
                dialog_type=webview.OPEN_DIALOG,
                file_types=file_types
            )
            
            if not file_path_tuple:
                # Cancelled by user
                return {"success": False, "cancelled": True}
                
            file_path = file_path_tuple[0] if isinstance(file_path_tuple, tuple) else file_path_tuple
            if not file_path:
                return {"success": False, "cancelled": True}
                
            # Read and parse JSON
            with open(file_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
                
            # Validation: check keys
            if not isinstance(data, dict):
                return {"success": False, "error": "Il file JSON non è valido (formato non corretto)."}
                
            has_history = 'history' in data
            has_spools = 'spools' in data
            has_settings = 'settings' in data
            has_sales = 'sales' in data
            has_printers = 'printers' in data
            
            if not (has_history or has_spools or has_settings):
                return {"success": False, "error": "Il file selezionato non è un backup valido di questa applicazione."}
                
            # Perform SQLite updates
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                
                # 1. Restore settings
                if has_settings and isinstance(data['settings'], dict):
                    cursor.execute("DELETE FROM settings")
                    for k, v in data['settings'].items():
                        cursor.execute("INSERT INTO settings (key, value) VALUES (?, ?)", (k, json.dumps(v)))
                        
                # 2. Restore spools
                if has_spools and isinstance(data['spools'], list):
                    cursor.execute("DELETE FROM spools")
                    for s in data['spools']:
                        cursor.execute("""
                            INSERT INTO spools (id, brand, material, weight, cost, link, remaining_weight, color, quantity)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            s['id'], s['brand'], s['material'], s['weight'], s['cost'], s.get('link'), 
                            s.get('remainingWeight', s['weight']), s.get('color', ''), s.get('quantity', 1)
                        ))
                        
                # 3. Restore projects (history)
                if has_history and isinstance(data['history'], list):
                    cursor.execute("DELETE FROM projects")
                    for p in data['history']:
                        cursor.execute("""
                            INSERT INTO projects (
                                id, date, name, weight, time_hours, time_mins, time_total_hours, 
                                cost_material, cost_hardware, cost_energy, cost_total_production, 
                                markup_factor, retail_price, profit, link, image, spool_id, printer_id
                            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            p['id'],
                            p['date'],
                            p['name'],
                            p['weight'],
                            p['timeHours'],
                            p['timeMins'],
                            p['timeTotalHours'],
                            p['costs']['material'],
                            p['costs']['hardware'],
                            p['costs']['energy'],
                            p['costs']['totalProduction'],
                            p['markupFactor'],
                            p['retailPrice'],
                            p['profit'],
                            p.get('link'),
                            p.get('image'),
                            p.get('spoolId'),
                            p.get('printerId')
                        ))
                
                # 4. Restore sales
                if has_sales and isinstance(data['sales'], list):
                    cursor.execute("DELETE FROM sales")
                    for sale in data['sales']:
                        cursor.execute("""
                            INSERT INTO sales (
                                id, project_id, date, name, image,
                                production_cost, suggested_price, selling_price, quantity
                            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            sale['id'],
                            sale.get('projectId'),
                            sale['date'],
                            sale['name'],
                            sale.get('image'),
                            sale['productionCost'],
                            sale['suggestedPrice'],
                            sale['sellingPrice'],
                            sale.get('quantity', 1)
                        ))
                elif has_sales:
                    cursor.execute("DELETE FROM sales")

                # 6. Restore prints
                if 'prints' in data and isinstance(data['prints'], list):
                    cursor.execute("DELETE FROM prints")
                    for p in data['prints']:
                        cursor.execute("""
                            INSERT INTO prints (id, project_id, name, color, quantity, production_cost, retail_price, image)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            p['id'],
                            p.get('projectId'),
                            p['name'],
                            p['color'],
                            p['quantity'],
                            p.get('productionCost', 0.0),
                            p.get('retailPrice', 0.0),
                            p.get('image')
                        ))
                elif 'prints' in data:
                    cursor.execute("DELETE FROM prints")

                # 5. Restore printers
                if has_printers and isinstance(data['printers'], list):
                    cursor.execute("DELETE FROM printers")
                    for printer in data['printers']:
                        cursor.execute("""
                            INSERT INTO printers (id, name, cost, lifetime, power)
                            VALUES (?, ?, ?, ?, ?)
                        """, (printer['id'], printer['name'], printer['cost'], printer['lifetime'], printer['power']))
                else:
                    # Seed default printer if none exists
                    cursor.execute("SELECT COUNT(*) FROM printers")
                    if cursor.fetchone()[0] == 0:
                        cursor.execute("""
                            INSERT INTO printers (id, name, cost, lifetime, power)
                            VALUES ('printer_default', 'Stampante Predefinita', 500.0, 5000.0, 150.0)
                        """)
                
                conn.commit()
                
            return {"success": True}
        except Exception as e:
            print(f"Error importing database: {e}", file=sys.stderr)
            return {"success": False, "error": str(e)}

def main():
    html_file = get_entrypoint()
    db_path = get_db_path()
    init_db(db_path)
    
    # Instantiate JS API
    api = Api(db_path)
    
    # Create webview window with the API passed to js_api
    window = webview.create_window(
        title='3D Cost Control - Calcolatore Stampe 3D',
        url=html_file,
        width=1120,
        height=760,
        resizable=True,
        min_size=(950, 650),
        background_color='#0a0c10',
        js_api=api
    )
    
    api.set_window(window)
    
    # Start the native window loop
    webview.start()

if __name__ == '__main__':
    main()

