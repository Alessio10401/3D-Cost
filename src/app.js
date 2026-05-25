// State Variables (Config and Data)
let settings = {
    printerCost: 500,
    printerLifetime: 5000,
    printerPower: 150,
    energyCost: 0.25,
    spoolCost: 20.00,
    spoolWeight: 1000,
    markupDefault: 3.0,
    userName: "",
    firstStartupCompleted: false,
    language: "it"
};

let history = [];
let spools = [];
let sales = [];
let printers = [];
let currentProjectImageData = null;
let editingProjectId = null;
let overrideRetailPrice = null;

// -------------------------------------------------------------
// TRANSLATIONS DICTIONARY (IT/EN)
// -------------------------------------------------------------
const translations = {
    it: {
        // Sidebar
        "nav-calculator": "Calcolatore",
        "nav-history": "Storico & Statistiche",
        "nav-spools": "Magazzino Bobine",
        "nav-sales": "Vendita",
        "nav-preferences": "Preferenze",
        "nav-settings": "Impostazioni",
        "nav-privacy": "Privacy & Sicurezza",
        "sidebar-credit": "Sviluppato da <strong>Alessio Carbone</strong> con l'aiuto di <strong>Gemini</strong>",
        "sidebar-offline": "Offline Ready",
        
        // Welcome screen
        "welcome-title": "Configurazione Iniziale",
        "welcome-subtitle": "Inserisci i tuoi parametri standard per configurare il programma sul tuo Mac.",
        "welcome-username-label": "Come ti chiami?",
        "welcome-printer-select-label": "Seleziona la tua Stampante 3D",
        "welcome-printer-select-placeholder": "-- Seleziona stampante --",
        "welcome-printer-select-custom": "Altra stampante (Specifiche personalizzate)...",
        "welcome-specs-title": "Specifiche Stampante",
        "welcome-printer-name-label": "Nome Stampante",
        "welcome-printer-cost-label": "Costo Stampante (€)",
        "welcome-printer-lifetime-label": "Vita Utile (ore)",
        "welcome-printer-power-label": "Potenza Media (W)",
        "welcome-markup-label": "Moltiplicatore Ricarico Predefinito",
        "welcome-markup-option-base": "2.0x (Rapporto base)",
        "welcome-markup-option-std": "3.0x (Standard consigliato)",
        "welcome-markup-option-high": "4.0x (Ricarico alto)",
        "welcome-markup-option-prem": "5.0x (Premium / Lusso)",
        "welcome-energy-label": "Costo Energia (€/kWh)",
        "welcome-submit-btn": "Inizia ad Usare il Programma",

        // Calculator tab
        "calc-title": "Calcolatore Costi Stampa",
        "calc-params-title": "Parametri di Stampa",
        "calc-project-name-label": "Nome Progetto",
        "calc-weight-label": "Peso del Modello (grammi)",
        "calc-time-label": "Tempo di Stampa",
        "calc-printer-label": "Stampante Utilizzata",
        "calc-spool-label": "Bobina Filamento",
        "calc-spool-placeholder": "Bobina Standard (Impostazioni)",
        "calc-spool-custom": "Inserisci bobina personalizzata...",
        "calc-custom-spool-cost": "Costo Bobina (€)",
        "calc-custom-spool-weight": "Peso Bobina (grammi)",
        "calc-link-label": "Link Modello (Es. Thingiverse, Printables)",
        "calc-image-label": "Foto Realizzazione",
        "calc-image-btn": "Scegli Foto",
        "calc-image-clear": "Rimuovi",
        "calc-markup-checkbox": "Personalizza fattore di ricarico",
        "calc-markup-label": "Fattore di Moltiplicazione (Ricarico)",
        "calc-btn-save": "Salva Progetto",
        "calc-btn-cancel": "Annulla Modifica",
        
        // Calculator results
        "res-title": "Riepilogo Costi",
        "res-retail-label": "Prezzo Consigliato (Vendita)",
        "res-markup-factor": "Ricarico",
        "res-production-label": "Costo Totale Produzione",
        "res-profit-label": "Profitto Netto",
        "res-chart-inner": "Produzione",
        "res-legend-material": "Filamento",
        "res-legend-hardware": "Ammortamento",
        "res-legend-energy": "Energia",

        // History tab
        "history-title": "Storico delle Stampe & Statistiche",
        "history-subtitle": "Traccia le tue stampe, monitora l'ammortamento della stampante ed esporta i dati.",
        "history-stat-time": "Tempo Stampa Totale",
        "history-stat-cost": "Spesa Totale Produzione",
        "history-stat-revenue": "Ricavo Totale Stimato",
        "history-stat-wear": "Ammortamento Maturato",
        "history-search-placeholder": "Cerca nei progetti...",
        "history-sort-label": "Ordina per:",
        "history-sort-recent": "Data (Più recente)",
        "history-sort-oldest": "Data (Meno recente)",
        "history-sort-cost-desc": "Costo (Più alto)",
        "history-sort-cost-asc": "Costo (Più basso)",
        "history-sort-name": "Nome (A-Z)",
        "history-th-photo": "Foto",
        "history-th-name": "Nome Progetto",
        "history-th-material": "Materiale",
        "history-th-cost": "Costo Prod.",
        "history-th-retail": "Prezzo Cons.",
        "history-th-time": "Tempo Stampa",
        "history-th-date": "Data",
        "history-th-actions": "Azioni",
        "history-empty": "Nessun progetto registrato nel database.",

        // Spools tab
        "spools-title": "Magazzino Bobine",
        "spools-subtitle": "Gestisci il tuo inventario di filamenti per selezionarli rapidamente nei calcoli.",
        "spools-add-title": "Aggiungi Nuova Bobina",
        "spools-brand-label": "Marca / Produttore",
        "spools-material-label": "Materiale e Colore (Es. PLA Nero, PETG Rosso)",
        "spools-weight-label": "Peso Filamento (grammi)",
        "spools-cost-label": "Costo Bobina (€)",
        "spools-link-label": "Link di Riacquisto (URL)",
        "spools-btn-save": "Salva Bobina",
        "spools-list-title": "Bobine in Inventario",
        "spools-th-brand": "Marca / Materiale",
        "spools-th-weight": "Peso",
        "spools-th-cost": "Costo",
        "spools-th-link": "Link",
        "spools-th-actions": "Azioni",
        "spools-empty": "Nessuna bobina registrata. Aggiungine una a sinistra.",

        // Sales tab
        "sales-title": "Vendita",
        "sales-subtitle": "Registra le vendite dei tuoi progetti, modifica i prezzi finali e monitora i profitti complessivi.",
        "sales-btn-export-csv": "Esporta Report (CSV)",
        "sales-add-title": "Registra Vendita",
        "sales-select-project-label": "Seleziona Progetto dallo Storico",
        "sales-project-search-placeholder": "Cerca prodotto per nome... (es. porta)",
        "sales-quantity-label": "Quantità Venduta",
        "sales-price-label": "Prezzo di Vendita Effettivo (€)",
        "sales-preview-cost": "Costo Produzione:",
        "sales-preview-suggested": "Prezzo Suggerito:",
        "sales-btn-register": "Registra Vendita",
        "sales-list-title": "Storico Vendite",
        "sales-th-photo": "Foto",
        "sales-th-name": "Nome Progetto",
        "sales-th-cost": "Costo Prod.",
        "sales-th-price": "Prezzo Vendita",
        "sales-th-qty": "Qtà",
        "sales-th-profit": "Profitto",
        "sales-th-actions": "Azioni",
        "sales-empty": "Nessuna vendita registrata.",
        "sales-dashboard-title": "Panoramica Profitti",
        "sales-mood-empty": "Nessun dato",
        "sales-chart-inner": "Profitto",
        "sales-legend-expenses": "Spese Totali",
        "sales-legend-revenue": "Ricavi Totali",
        "sales-summary-qty": "Pezzi Venduti",
        "sales-summary-profit": "Profitto Netto",
        "sales-summary-margin": "Margine %",
        "sales-trend-title": "Andamento Mensile Spese / Ricavi",
        "sales-trend-loading": "Caricamento dati andamento...",

        // Preferences tab
        "pref-title": "Preferenze di Calcolo",
        "pref-subtitle": "Definisci i valori predefiniti per i tuoi calcoli. Verranno salvati permanentemente sul tuo Mac.",
        "pref-hardware-title": "Ammortamento Stampante 3D",
        "pref-hardware-desc": "Inserisci il valore d'acquisto della stampante e la stima delle ore di vita utile. L'applicazione ripartirà questo costo in modo microscopico ad ogni ora di stampa.",
        "pref-printer-cost-label": "Costo Stampante (€)",
        "pref-printer-lifetime-label": "Durata Vita Utile Stimata (ore)",
        "pref-printer-lifetime-hint": "Un valore comune è 5000-8000 ore prima di una manutenzione straordinaria o sostituzione.",
        "pref-wear-hourly": "Costo di Usura Oraria Calcolato:",
        "pref-consumables-title": "Consumabili & Ricarico Standard",
        "pref-spool-cost-label": "Costo Bobina Standard (€)",
        "pref-spool-weight-label": "Peso Bobina Standard (g)",
        "pref-markup-label": "Fattore di Ricarico Predefinito (Es. 1x3)",
        "pref-markup-hint": "Questo moltiplica il costo totale di produzione per ottenere il prezzo finale (es. ricarico del 3x).",
        "pref-energy-title": "Consumo Energetico",
        "pref-energy-power-label": "Potenza Media Stampante (W)",
        "pref-energy-power-hint": "Molte stampanti desktop consumano mediamente tra i 100W e i 250W.",
        "pref-energy-cost-label": "Costo Energia (€/kWh)",
        "pref-energy-cost-hint": "Controlla la tua bolletta (solitamente tra €0.20 e €0.40 per kWh).",
        "pref-energy-hourly": "Costo Energia Orario Calcolato",
        "pref-profiles-title": "Profili Stampanti 3D",
        "pref-profiles-desc": "Configura e gestisci le tue stampanti. Ciascuna stampante ha valori specifici per il calcolo dell'ammortamento orario e del consumo energetico.",
        "printer-select-label": "Seleziona Modello Stampante",
        "printer-select-placeholder": "-- Seleziona stampante --",
        "printer-select-custom": "Altra stampante (Specifiche personalizzate)...",
        "printer-name-label": "Nome Stampante",
        "printer-cost-label": "Costo Stampante (€)",
        "printer-lifetime-label": "Vita Utile (ore)",
        "printer-power-label": "Potenza Media (W)",
        "btn-add-printer": "Aggiungi",
        "pref-th-name": "Nome Stampante",
        "pref-th-cost": "Costo (€)",
        "pref-th-lifetime": "Vita (h)",
        "pref-th-power": "Potenza (W)",
        "pref-th-actions": "Azioni",
        "btn-reset-pref": "Ripristina Valori Iniziali",
        "btn-save-pref": "Salva Configurazione",

        // Settings tab
        "settings-title": "Impostazioni di Sistema",
        "settings-subtitle": "Gestisci il tuo profilo utente, le opzioni di localizzazione e i backup dei dati.",
        "settings-profile-title": "Profilo Utente",
        "settings-profile-desc": "Modifica il tuo nome per personalizzare il saluto nell'applicazione.",
        "settings-username-label": "Nome Utente",
        "settings-lang-title": "Lingua dell'Applicazione",
        "settings-lang-desc": "Scegli la tua lingua preferita. L'interfaccia si aggiornerà istantaneamente.",
        "settings-backup-title": "Gestione Dati & Backup",
        "settings-backup-desc": "Esporta o importa tutti i dati dell'applicazione (bobine, progetti, vendite) in formato JSON.",
        "btn-export-backup": "Esporta Database (JSON)",
        "btn-import-backup": "Importa Database (JSON)",
        "settings-danger-title": "Zona di Pericolo",
        "settings-danger-desc": "Questa operazione eliminerà permanentemente tutti i progetti, bobine, stampanti e vendite, riportando l'applicazione allo stato iniziale.",
        "btn-factory-reset": "Ripristina Dati di Fabbrica",
        "btn-save-settings": "Salva Impostazioni",

        // Privacy tab
        "privacy-title": "Privacy & Sicurezza dei Dati",
        "privacy-subtitle": "L'applicazione è progettata per operare in modo locale, trasparente e sicuro.",
        "privacy-hero-title": "100% Offline & Privato",
        "privacy-hero-desc": "Tutti i calcoli, i costi, le bobine configurate e lo storico delle vendite rimangono memorizzati esclusivamente sul tuo computer. Non inviamo dati personali a nessun server esterno, mantenendo la tua privacy al sicuro da qualsiasi tracciamento online.",
        "privacy-shield-status": "STATO SICUREZZA",
        "privacy-shield-local": "Locale & Protetto",

        // Placeholder inputs (with -placeholder suffix)
        "project-name-placeholder": "Es. Supporto Cuffie Articolato",
        "project-link-placeholder": "https://example.com/model",
        "spool-brand-placeholder": "Es. Sunlu, Prusament, Esun",
        "spool-material-placeholder": "Es. PLA Grigio",
        "spool-link-placeholder": "https://amazon.it/...",
        "setting-user-name-placeholder": "Il tuo nome",
        "welcome-username-placeholder": "Es. Mario Rossi",
        "welcome-printer-name-placeholder": "Es. Mia Stampante",
        "welcome-printer-cost-placeholder": "Es. 500",
        "welcome-printer-lifetime-placeholder": "Es. 5000",
        "welcome-printer-power-placeholder": "Es. 150",
        "welcome-energy-placeholder": "Es. 0.25",
        "printer-name-placeholder": "Es. Bambu Lab X1C",
        "printer-cost-placeholder": "Es. 1200",
        "printer-lifetime-placeholder": "Es. 8000",
        "printer-power-placeholder": "Es. 200",
        "calc-hours-placeholder": "Ore",
        "calc-mins-placeholder": "Min",

        // Toasts
        "toast-settings-saved": "Impostazioni salvate con successo!",
        "toast-settings-error": "Errore durante il salvataggio!",
        "toast-project-modified": "Progetto modificato con successo!",
        "toast-project-saved": "Progetto salvato con successo nello storico!",
        "toast-project-error": "Errore durante il salvataggio del progetto!",
        "toast-pref-reset": "Impostazioni ripristinate!",
        "toast-pref-reset-error": "Errore durante il ripristino!",
        "toast-app-ready": "Applicazione pronta!",
        "toast-init-error": "Errore durante l'inizializzazione!",
        "toast-printer-removed": "Stampante rimossa!",
        "toast-printer-remove-error": "Errore durante l'eliminazione della stampante!",
        "toast-printer-added": "Stampante aggiunta!",
        "toast-printer-add-error": "Errore durante l'aggiunta della stampante!",
        "toast-spool-added": "Bobina aggiunta all'inventario!",
        "toast-spool-error": "Errore durante il salvataggio della bobina!",
        "toast-spool-removed": "Bobina rimossa!",
        "toast-spool-remove-error": "Errore durante la rimozione della bobina!",
        "toast-no-export-data": "Nessun dato da esportare!",
        "toast-export-success": "Database esportato con successo!",
        "toast-export-error": "Errore durante l'esportazione: ",
        "toast-import-success": "Database importato con successo! Ricarico...",
        "toast-import-error": "Errore durante l'importazione: ",
        "toast-project-removed": "Progetto eliminato dallo storico!",
        "toast-project-remove-error": "Errore durante l'eliminazione del progetto!",
        "toast-select-suggestion": "Seleziona un progetto valido dall'elenco dei suggerimenti!",
        "toast-sale-registered": "Vendita registrata con successo!",
        "toast-sale-error": "Errore durante la registrazione della vendita!",
        "toast-no-sales-export": "Nessuna vendita registrata da esportare!",
        "toast-csv-export-success": "Report vendite CSV esportato con successo!",
        "toast-price-update-error": "Errore durante l'aggiornamento del prezzo!",
        "toast-sale-removed": "Vendita eliminata!",
        "toast-sale-remove-error": "Errore durante l'eliminazione della vendita!"
    },
    en: {
        // Sidebar
        "nav-calculator": "Calculator",
        "nav-history": "History & Stats",
        "nav-spools": "Spools Inventory",
        "nav-sales": "Sales Ledger",
        "nav-preferences": "Preferences",
        "nav-settings": "Settings",
        "nav-privacy": "Privacy & Security",
        "sidebar-credit": "Developed by <strong>Alessio Carbone</strong> with help from <strong>Gemini</strong>",
        "sidebar-offline": "Offline Ready",
        
        // Welcome screen
        "welcome-title": "Initial Setup",
        "welcome-subtitle": "Enter your standard parameters to configure the program on your Mac.",
        "welcome-username-label": "What is your name?",
        "welcome-printer-select-label": "Select your 3D Printer",
        "welcome-printer-select-placeholder": "-- Select printer --",
        "welcome-printer-select-custom": "Other printer (Custom specifications)...",
        "welcome-specs-title": "Printer Specifications",
        "welcome-printer-name-label": "Printer Name",
        "welcome-printer-cost-label": "Printer Cost (€)",
        "welcome-printer-lifetime-label": "Useful Lifetime (hours)",
        "welcome-printer-power-label": "Average Power (W)",
        "welcome-markup-label": "Default Markup Multiplier",
        "welcome-markup-option-base": "2.0x (Base ratio)",
        "welcome-markup-option-std": "3.0x (Standard recommended)",
        "welcome-markup-option-high": "4.0x (High markup)",
        "welcome-markup-option-prem": "5.0x (Premium / Luxury)",
        "welcome-energy-label": "Energy Cost (€/kWh)",
        "welcome-submit-btn": "Start Using the Program",

        // Calculator tab
        "calc-title": "Print Cost Calculator",
        "calc-params-title": "Print Parameters",
        "calc-project-name-label": "Project Name",
        "calc-weight-label": "Model Weight (grams)",
        "calc-time-label": "Print Time",
        "calc-printer-label": "Used Printer",
        "calc-spool-label": "Filament Spool",
        "calc-spool-placeholder": "Standard Spool (Settings)",
        "calc-spool-custom": "Enter custom spool...",
        "calc-custom-spool-cost": "Spool Cost (€)",
        "calc-custom-spool-weight": "Spool Weight (grams)",
        "calc-link-label": "Model Link (e.g. Thingiverse, Printables)",
        "calc-image-label": "Make Photo",
        "calc-image-btn": "Choose Photo",
        "calc-image-clear": "Remove",
        "calc-markup-checkbox": "Customize markup factor",
        "calc-markup-label": "Multiplication Factor (Markup)",
        "calc-btn-save": "Save Project",
        "calc-btn-cancel": "Cancel Edit",
        
        // Calculator results
        "res-title": "Cost Summary",
        "res-retail-label": "Recommended Retail Price",
        "res-markup-factor": "Markup",
        "res-production-label": "Total Production Cost",
        "res-profit-label": "Net Profit",
        "res-chart-inner": "Production",
        "res-legend-material": "Filament",
        "res-legend-hardware": "Depreciation",
        "res-legend-energy": "Energy",

        // History tab
        "history-title": "Print History & Statistics",
        "history-subtitle": "Track your prints, monitor printer depreciation, and export data.",
        "history-stat-time": "Total Print Time",
        "history-stat-cost": "Total Production Expense",
        "history-stat-revenue": "Total Estimated Revenue",
        "history-stat-wear": "Accumulated Depreciation",
        "history-search-placeholder": "Search projects...",
        "history-sort-label": "Sort by:",
        "history-sort-recent": "Date (Recent)",
        "history-sort-oldest": "Date (Oldest)",
        "history-sort-cost-desc": "Cost (Descending)",
        "history-sort-cost-asc": "Cost (Ascending)",
        "history-sort-name": "Name (A-Z)",
        "history-th-photo": "Photo",
        "history-th-name": "Project Name",
        "history-th-material": "Material",
        "history-th-cost": "Prod. Cost",
        "history-th-retail": "Retail Price",
        "history-th-time": "Print Time",
        "history-th-date": "Date",
        "history-th-actions": "Actions",
        "history-empty": "No projects saved in the database.",

        // Spools tab
        "spools-title": "Spools Inventory",
        "spools-subtitle": "Manage your filament inventory to quickly select them in calculations.",
        "spools-add-title": "Add New Spool",
        "spools-brand-label": "Brand / Manufacturer",
        "spools-material-label": "Material & Color (e.g. PLA Black, PETG Red)",
        "spools-weight-label": "Filament Weight (grams)",
        "spools-cost-label": "Spool Cost (€)",
        "spools-link-label": "Reorder Link (URL)",
        "spools-btn-save": "Save Spool",
        "spools-list-title": "Spools in Inventory",
        "spools-th-brand": "Brand / Material",
        "spools-th-weight": "Weight",
        "spools-th-cost": "Cost",
        "spools-th-link": "Link",
        "spools-th-actions": "Actions",
        "spools-empty": "No spools registered. Add one on the left.",

        // Sales tab
        "sales-title": "Sales Ledger",
        "sales-subtitle": "Register sales of your projects, modify final prices, and monitor overall profits.",
        "sales-btn-export-csv": "Export Report (CSV)",
        "sales-add-title": "Register Sale",
        "sales-select-project-label": "Select Project from History",
        "sales-project-search-placeholder": "Search product by name... (e.g. door)",
        "sales-quantity-label": "Quantity Sold",
        "sales-price-label": "Actual Selling Price (€)",
        "sales-preview-cost": "Prod. Cost:",
        "sales-preview-suggested": "Suggested Price:",
        "sales-btn-register": "Register Sale",
        "sales-list-title": "Sales History",
        "sales-th-photo": "Photo",
        "sales-th-name": "Project Name",
        "sales-th-cost": "Prod. Cost",
        "sales-th-price": "Selling Price",
        "sales-th-qty": "Qty",
        "sales-th-profit": "Profit",
        "sales-th-actions": "Actions",
        "sales-empty": "No sales registered.",
        "sales-dashboard-title": "Profit Overview",
        "sales-mood-empty": "No data",
        "sales-chart-inner": "Profit",
        "sales-legend-expenses": "Total Expenses",
        "sales-legend-revenue": "Total Revenues",
        "sales-summary-qty": "Items Sold",
        "sales-summary-profit": "Net Profit",
        "sales-summary-margin": "Margin %",
        "sales-trend-title": "Monthly Expense / Revenue Trend",
        "sales-trend-loading": "Loading trend data...",

        // Preferences tab
        "pref-title": "Calculation Preferences",
        "pref-subtitle": "Define default values for your calculations. They will be saved permanently on your Mac.",
        "pref-hardware-title": "3D Printer Depreciation",
        "pref-hardware-desc": "Enter the purchase value of the printer and the estimated useful lifetime hours. The application will distribute this cost microscopically for each print hour.",
        "pref-printer-cost-label": "Printer Cost (€)",
        "pref-printer-lifetime-label": "Estimated Useful Lifetime (hours)",
        "pref-printer-lifetime-hint": "A common value is 5000-8000 hours before major maintenance or replacement.",
        "pref-wear-hourly": "Calculated Hourly Wear Cost:",
        "pref-consumables-title": "Consumables & Default Markup",
        "pref-spool-cost-label": "Standard Spool Cost (€)",
        "pref-spool-weight-label": "Standard Spool Weight (g)",
        "pref-markup-label": "Default Markup Factor (e.g., 1x3)",
        "pref-markup-hint": "This multiplies the total production cost to obtain the final price (e.g., 3x markup).",
        "pref-energy-title": "Energy Consumption",
        "pref-energy-power-label": "Average Printer Power (W)",
        "pref-energy-power-hint": "Many desktop printers consume on average between 100W and 250W.",
        "pref-energy-cost-label": "Energy Cost (€/kWh)",
        "pref-energy-cost-hint": "Check your bill (typically between €0.20 and €0.40 per kWh).",
        "pref-energy-hourly": "Calculated Hourly Energy Cost",
        "pref-profiles-title": "3D Printer Profiles",
        "pref-profiles-desc": "Configure and manage your printers. Each printer has specific values to calculate hourly wear and energy consumption.",
        "printer-select-label": "Select Printer Model",
        "printer-select-placeholder": "-- Select printer --",
        "printer-select-custom": "Other printer (Custom specifications)...",
        "printer-name-label": "Printer Name",
        "printer-cost-label": "Printer Cost (€)",
        "printer-lifetime-label": "Useful Lifetime (hours)",
        "printer-power-label": "Average Power (W)",
        "btn-add-printer": "Add",
        "pref-th-name": "Printer Name",
        "pref-th-cost": "Cost (€)",
        "pref-th-lifetime": "Lifetime (h)",
        "pref-th-power": "Power (W)",
        "pref-th-actions": "Actions",
        "btn-reset-pref": "Restore Initial Defaults",
        "btn-save-pref": "Save Preferences",

        // Settings tab
        "settings-title": "System Settings",
        "settings-subtitle": "Manage your user profile, localization options, and data backups.",
        "settings-profile-title": "User Profile",
        "settings-profile-desc": "Edit your name to personalize the greeting in the application.",
        "settings-username-label": "Username",
        "settings-lang-title": "Application Language",
        "settings-lang-desc": "Choose your preferred language. The interface will update instantly.",
        "settings-backup-title": "Data Management & Backup",
        "settings-backup-desc": "Export or import all application data (spools, projects, sales) in JSON format.",
        "btn-export-backup": "Export Database (JSON)",
        "btn-import-backup": "Import Database (JSON)",
        "settings-danger-title": "Danger Zone",
        "settings-danger-desc": "This operation will permanently delete all projects, spools, printers, and sales, returning the application to its initial state.",
        "btn-factory-reset": "Factory Reset",
        "btn-save-settings": "Save Settings",

        // Privacy tab
        "privacy-title": "Privacy & Data Security",
        "privacy-subtitle": "The application is designed to operate locally, transparently, and securely.",
        "privacy-hero-title": "100% Offline & Private",
        "privacy-hero-desc": "All calculations, costs, configured spools, and sales history remain stored exclusively on your computer. We do not send personal data to any external server, keeping your privacy safe from any online tracking.",
        "privacy-shield-status": "SECURITY STATUS",
        "privacy-shield-local": "Local & Protected",

        // Placeholder inputs (with -placeholder suffix)
        "project-name-placeholder": "e.g. Articulated Headphone Stand",
        "project-link-placeholder": "https://example.com/model",
        "spool-brand-placeholder": "e.g. Sunlu, Prusament, Esun",
        "spool-material-placeholder": "e.g. Grey PLA",
        "spool-link-placeholder": "https://amazon.com/...",
        "setting-user-name-placeholder": "Your name",
        "welcome-username-placeholder": "e.g. Mario Rossi",
        "welcome-printer-name-placeholder": "e.g. My Printer",
        "welcome-printer-cost-placeholder": "e.g. 500",
        "welcome-printer-lifetime-placeholder": "e.g. 5000",
        "welcome-printer-power-placeholder": "e.g. 150",
        "welcome-energy-placeholder": "e.g. 0.25",
        "printer-name-placeholder": "e.g. Bambu Lab X1C",
        "printer-cost-placeholder": "e.g. 1200",
        "printer-lifetime-placeholder": "e.g. 8000",
        "printer-power-placeholder": "e.g. 200",
        "calc-hours-placeholder": "Hours",
        "calc-mins-placeholder": "Mins",

        // Toasts
        "toast-settings-saved": "Settings saved successfully!",
        "toast-settings-error": "Error saving settings!",
        "toast-project-modified": "Project modified successfully!",
        "toast-project-saved": "Project successfully saved to history!",
        "toast-project-error": "Error saving the project!",
        "toast-pref-reset": "Settings restored!",
        "toast-pref-reset-error": "Error during restore!",
        "toast-app-ready": "Application ready!",
        "toast-init-error": "Error during initialization!",
        "toast-printer-removed": "Printer removed!",
        "toast-printer-remove-error": "Error deleting the printer!",
        "toast-printer-added": "Printer added!",
        "toast-printer-add-error": "Error adding the printer!",
        "toast-spool-added": "Spool added to inventory!",
        "toast-spool-error": "Error saving the spool!",
        "toast-spool-removed": "Spool removed!",
        "toast-spool-remove-error": "Error removing the spool!",
        "toast-no-export-data": "No data to export!",
        "toast-export-success": "Database successfully exported!",
        "toast-export-error": "Error during export: ",
        "toast-import-success": "Database successfully imported! Reloading...",
        "toast-import-error": "Error during import: ",
        "toast-project-removed": "Project removed from history!",
        "toast-project-remove-error": "Error deleting the project!",
        "toast-select-suggestion": "Select a valid project from the suggestions list!",
        "toast-sale-registered": "Sale registered successfully!",
        "toast-sale-error": "Error registering the sale!",
        "toast-no-sales-export": "No registered sales to export!",
        "toast-csv-export-success": "Sales CSV report successfully exported!",
        "toast-price-update-error": "Error updating the price!",
        "toast-sale-removed": "Sale deleted!",
        "toast-sale-remove-error": "Error deleting the sale!"
    }
};

// DOM Elements - Navigation Tabs
const tabs = document.querySelectorAll('.nav-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Calculator DOM Elements
const calcForm = document.getElementById('calc-form');
const projectNameInput = document.getElementById('project-name');
const printWeightInput = document.getElementById('print-weight');
const printHoursInput = document.getElementById('print-time-hours');
const printMinsInput = document.getElementById('print-time-mins');

const selectSpool = document.getElementById('select-spool');
const customSpoolFieldsWrapper = document.getElementById('custom-spool-fields-wrapper');
const customSpoolCostInput = document.getElementById('custom-spool-cost');
const customSpoolWeightInput = document.getElementById('custom-spool-weight');

const projectLinkInput = document.getElementById('project-link');
const projectImageInput = document.getElementById('project-image');
const projectImagePreview = document.getElementById('project-image-preview');
const projectImageClear = document.getElementById('project-image-clear');
const cancelEditBtn = document.getElementById('cancel-edit-btn');
const selectPrinter = document.getElementById('select-printer');

// Printers profiles DOM Elements
const printersTbody = document.getElementById('printers-tbody');
const printerForm = document.getElementById('printer-form');
const printerNameInput = document.getElementById('printer-name');
const printerCostInput = document.getElementById('printer-cost');
const printerLifetimeInput = document.getElementById('printer-lifetime');
const printerPowerInput = document.getElementById('printer-power');

const useCustomMarkupChk = document.getElementById('use-custom-markup');
const customMarkupFields = document.getElementById('custom-markup-fields');
const customMarkupSlider = document.getElementById('custom-markup');
const customMarkupVal = document.getElementById('custom-markup-val');

// Results DOM Elements
const resRetailPrice = document.getElementById('res-retail-price');
const resMarkupFactor = document.getElementById('res-markup-factor');
const resProductionCost = document.getElementById('res-production-cost');
const resProfit = document.getElementById('res-profit');
const resCostMaterial = document.getElementById('res-cost-material');
const resCostHardware = document.getElementById('res-cost-hardware');
const resCostEnergy = document.getElementById('res-cost-energy');

const chartTotalValue = document.getElementById('chart-total-value');
const segMaterial = document.getElementById('segment-material');
const segHardware = document.getElementById('segment-hardware');
const segEnergy = document.getElementById('segment-energy');

// History & Statistics DOM Elements
const statTotalTime = document.getElementById('stat-total-time');
const statTotalCost = document.getElementById('stat-total-cost');
const statTotalRevenue = document.getElementById('stat-total-revenue');
const statTotalWear = document.getElementById('stat-total-wear');
const statWearPercent = document.getElementById('stat-wear-percent');

const searchHistory = document.getElementById('search-history');
const sortHistory = document.getElementById('sort-history');
const historyTbody = document.getElementById('history-tbody');
const exportDataBtn = document.getElementById('export-data-btn');
const importDataBtn = document.getElementById('import-data-btn');

// Spools Inventory DOM Elements
const spoolForm = document.getElementById('spool-form');
const spoolBrandInput = document.getElementById('spool-brand');
const spoolMaterialInput = document.getElementById('spool-material');
const spoolWeightInput = document.getElementById('spool-weight');
const spoolCostInput = document.getElementById('spool-cost');
const spoolLinkInput = document.getElementById('spool-link');
const spoolsTbody = document.getElementById('spools-tbody');

// Settings DOM Elements
const setPrinterCost = document.getElementById('setting-printer-cost');
const setPrinterLifetime = document.getElementById('setting-printer-lifetime');
const setPrinterPower = document.getElementById('setting-printer-power');
const setEnergyCost = document.getElementById('setting-energy-cost');
const setSpoolCost = document.getElementById('setting-spool-cost');
const setSpoolWeight = document.getElementById('setting-spool-weight');
const setMarkupDefault = document.getElementById('setting-markup-default');
const setMarkupDefaultVal = document.getElementById('setting-markup-default-val');

const calcWearHourly = document.getElementById('calc-wear-hourly');
const calcEnergyHourly = document.getElementById('calc-energy-hourly');
const saveSettingsBtn = document.getElementById('save-settings-btn');
const resetSettingsBtn = document.getElementById('reset-settings-btn');
const settingUserNameInput = document.getElementById('setting-user-name');
const saveAppSettingsBtn = document.getElementById('save-app-settings-btn');
const factoryResetBtn = document.getElementById('factory-reset-btn');
const printerSelectProfile = document.getElementById('printer-select-profile');
const printerSpecsWrapper = document.getElementById('printer-specs-wrapper');

// Welcome Setup Screen DOM Elements
const welcomeOverlay = document.getElementById('welcome-overlay');
const welcomeForm = document.getElementById('welcome-form');
const welcomeUsername = document.getElementById('welcome-username');
const welcomePrinterSelect = document.getElementById('welcome-printer-select');
const welcomePrinterSpecsWrapper = document.getElementById('welcome-printer-specs-wrapper');
const welcomePrinterName = document.getElementById('welcome-printer-name');
const welcomePrinterCost = document.getElementById('welcome-printer-cost');
const welcomePrinterLifetime = document.getElementById('welcome-printer-lifetime');
const welcomePrinterPower = document.getElementById('welcome-printer-power');
const welcomeMarkup = document.getElementById('welcome-markup');
const welcomeEnergy = document.getElementById('welcome-energy');

// Sales DOM Elements
const saleForm = document.getElementById('sale-form');
const saleProjectSearch = document.getElementById('sale-project-search');
const saleProjectId = document.getElementById('sale-project-id');
const autocompleteSuggestions = document.getElementById('autocomplete-suggestions');
const saleQuantityInput = document.getElementById('sale-quantity');
const salePriceInput = document.getElementById('sale-price');
const salePreviewInfo = document.getElementById('sale-preview-info');
const salePreviewCost = document.getElementById('sale-preview-cost');
const salePreviewSuggested = document.getElementById('sale-preview-suggested');
const salesTbody = document.getElementById('sales-tbody');

// Sales Dashboard DOM Elements
const moodFaceWrapper = document.getElementById('mood-face-wrapper');
const moodMouth = document.getElementById('mood-mouth');
const moodLabel = document.getElementById('mood-label');
const salesSegExpenses = document.getElementById('sales-seg-expenses');
const salesSegRevenue = document.getElementById('sales-seg-revenue');
const salesChartProfit = document.getElementById('sales-chart-profit');
const salesTotalExpenses = document.getElementById('sales-total-expenses');
const salesTotalRevenue = document.getElementById('sales-total-revenue');
const salesTotalQty = document.getElementById('sales-total-qty');
const salesNetProfit = document.getElementById('sales-net-profit');
const salesMarginPct = document.getElementById('sales-margin-pct');
const exportSalesCsvBtn = document.getElementById('export-sales-csv-btn');

// Notification Toast Element
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    setupTabNavigation();
    setupCalculatorEvents();
    setupSettingsEvents();
    setupPrinterEvents();
    setupSpoolsEvents();
    setupHistoryEvents();
    setupSalesEvents();
    setupWelcomeEvents();
    
    // Check if pywebview is available, otherwise mock it for standard browser compatibility
    if (window.pywebview && window.pywebview.api) {
        initializeAppState();
    } else {
        window.addEventListener('pywebviewready', initializeAppState);
        // Fallback for browser-only testing
        setTimeout(() => {
            if (!window.pywebview || !window.pywebview.api) {
                console.warn("pywebview API not detected, falling back to localStorage");
                setupMockApi();
                initializeAppState();
            }
        }, 800);
    }
});

function setupMockApi() {
    window.pywebview = {
        api: {
            get_settings: async () => {
                const saved = localStorage.getItem('3d_cost_settings');
                return saved ? JSON.parse(saved) : null;
            },
            save_settings: async (settings) => {
                localStorage.setItem('3d_cost_settings', JSON.stringify(settings));
                return true;
            },
            get_spools: async () => {
                const saved = localStorage.getItem('3d_cost_spools');
                return saved ? JSON.parse(saved) : [];
            },
            add_spool: async (spool) => {
                const saved = localStorage.getItem('3d_cost_spools');
                let list = saved ? JSON.parse(saved) : [];
                list = list.filter(s => s.id !== spool.id);
                list.push(spool);
                localStorage.setItem('3d_cost_spools', JSON.stringify(list));
                return true;
            },
            delete_spool: async (id) => {
                const saved = localStorage.getItem('3d_cost_spools');
                if (saved) {
                    let list = JSON.parse(saved);
                    list = list.filter(s => s.id !== id);
                    localStorage.setItem('3d_cost_spools', JSON.stringify(list));
                }
                return true;
            },
            get_history: async () => {
                const saved = localStorage.getItem('3d_cost_history');
                return saved ? JSON.parse(saved) : [];
            },
            add_project: async (project) => {
                const savedHistory = localStorage.getItem('3d_cost_history');
                let historyList = savedHistory ? JSON.parse(savedHistory) : [];
                const oldProject = historyList.find(p => p.id === project.id);
                
                const savedSpools = localStorage.getItem('3d_cost_spools');
                let spoolList = savedSpools ? JSON.parse(savedSpools) : [];
                
                if (oldProject) {
                    const oldSpoolId = oldProject.spoolId;
                    const oldWeight = oldProject.weight;
                    if (oldSpoolId && oldSpoolId !== 'default' && oldSpoolId !== 'custom') {
                        const spool = spoolList.find(s => s.id === oldSpoolId);
                        if (spool) spool.remainingWeight = (spool.remainingWeight !== undefined ? spool.remainingWeight : spool.weight) + oldWeight;
                    }
                }
                
                const newSpoolId = project.spoolId;
                const newWeight = project.weight;
                if (newSpoolId && newSpoolId !== 'default' && newSpoolId !== 'custom') {
                    const spool = spoolList.find(s => s.id === newSpoolId);
                    if (spool) spool.remainingWeight = (spool.remainingWeight !== undefined ? spool.remainingWeight : spool.weight) - newWeight;
                }
                
                localStorage.setItem('3d_cost_spools', JSON.stringify(spoolList));
                
                historyList = historyList.filter(p => p.id !== project.id);
                historyList.push(project);
                localStorage.setItem('3d_cost_history', JSON.stringify(historyList));
                return true;
            },
            delete_project: async (id) => {
                const savedHistory = localStorage.getItem('3d_cost_history');
                if (savedHistory) {
                    let historyList = JSON.parse(savedHistory);
                    const project = historyList.find(p => p.id === id);
                    if (project) {
                        const spoolId = project.spoolId;
                        const weight = project.weight;
                        if (spoolId && spoolId !== 'default' && spoolId !== 'custom') {
                            const savedSpools = localStorage.getItem('3d_cost_spools');
                            if (savedSpools) {
                                let spoolList = JSON.parse(savedSpools);
                                const spool = spoolList.find(s => s.id === spoolId);
                                if (spool) {
                                    spool.remainingWeight = (spool.remainingWeight !== undefined ? spool.remainingWeight : spool.weight) + weight;
                                    localStorage.setItem('3d_cost_spools', JSON.stringify(spoolList));
                                }
                            }
                        }
                    }
                    historyList = historyList.filter(p => p.id !== id);
                    localStorage.setItem('3d_cost_history', JSON.stringify(historyList));
                }
                return true;
            },
            get_sales: async () => {
                const saved = localStorage.getItem('3d_cost_sales');
                return saved ? JSON.parse(saved) : [];
            },
            add_sale: async (sale) => {
                const saved = localStorage.getItem('3d_cost_sales');
                let list = saved ? JSON.parse(saved) : [];
                list = list.filter(s => s.id !== sale.id);
                list.push(sale);
                localStorage.setItem('3d_cost_sales', JSON.stringify(list));
                return true;
            },
            update_sale_price: async (id, price) => {
                const saved = localStorage.getItem('3d_cost_sales');
                if (saved) {
                    let list = JSON.parse(saved);
                    const sale = list.find(s => s.id === id);
                    if (sale) sale.sellingPrice = price;
                    localStorage.setItem('3d_cost_sales', JSON.stringify(list));
                }
                return true;
            },
            delete_sale: async (id) => {
                const saved = localStorage.getItem('3d_cost_sales');
                if (saved) {
                    let list = JSON.parse(saved);
                    list = list.filter(s => s.id !== id);
                    localStorage.setItem('3d_cost_sales', JSON.stringify(list));
                }
                return true;
            },
            export_database: async (data) => {
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
                const downloadAnchor = document.createElement('a');
                downloadAnchor.setAttribute("href", dataStr);
                downloadAnchor.setAttribute("download", `3d_cost_backup_mock.json`);
                document.body.appendChild(downloadAnchor);
                downloadAnchor.click();
                downloadAnchor.remove();
                return { success: true };
            },
            import_database: async () => {
                const jsonStr = prompt("Incolla qui il contenuto JSON del tuo backup per simularlo nel browser:");
                if (!jsonStr) return { cancelled: true };
                try {
                    const data = JSON.parse(jsonStr);
                    if (data.settings) localStorage.setItem('3d_cost_settings', JSON.stringify(data.settings));
                    if (data.spools) localStorage.setItem('3d_cost_spools', JSON.stringify(data.spools));
                    if (data.history) localStorage.setItem('3d_cost_history', JSON.stringify(data.history));
                    if (data.sales) localStorage.setItem('3d_cost_sales', JSON.stringify(data.sales));
                    if (data.printers) localStorage.setItem('3d_cost_printers', JSON.stringify(data.printers));
                    return { success: true };
                } catch(e) {
                    return { success: false, error: "JSON non valido" };
                }
            },
            reset_database: async () => {
                localStorage.removeItem('3d_cost_settings');
                localStorage.removeItem('3d_cost_spools');
                localStorage.removeItem('3d_cost_history');
                localStorage.removeItem('3d_cost_sales');
                localStorage.removeItem('3d_cost_printers');
                return { success: true };
            },
            get_printers: async () => {
                const saved = localStorage.getItem('3d_cost_printers');
                if (saved) return JSON.parse(saved);
                const defaults = [{id: 'printer_default', name: 'Stampante Predefinita', cost: 500.0, lifetime: 5000.0, power: 150.0}];
                localStorage.setItem('3d_cost_printers', JSON.stringify(defaults));
                return defaults;
            },
            add_printer: async (printer) => {
                const saved = localStorage.getItem('3d_cost_printers');
                let list = saved ? JSON.parse(saved) : [];
                list = list.filter(p => p.id !== printer.id);
                list.push(printer);
                localStorage.setItem('3d_cost_printers', JSON.stringify(list));
                return true;
            },
            delete_printer: async (id) => {
                const saved = localStorage.getItem('3d_cost_printers');
                if (saved) {
                    let list = JSON.parse(saved);
                    list = list.filter(p => p.id !== id);
                    localStorage.setItem('3d_cost_printers', JSON.stringify(list));
                }
                return true;
            },
            export_sales_csv: async () => {
                const dataStr = "data:text/csv;charset=utf-8,ID;Nome;Costo\n";
                const downloadAnchor = document.createElement('a');
                downloadAnchor.setAttribute("href", dataStr);
                downloadAnchor.setAttribute("download", `sales_mock.csv`);
                document.body.appendChild(downloadAnchor);
                downloadAnchor.click();
                downloadAnchor.remove();
                return { success: true };
            }
        }
    };
}

async function initializeAppState() {
    await loadSettings();
    await loadPrinters();
    await loadSpools();
    await loadHistory();
    await loadSales();
    
    // Check if first startup is completed
    if (!settings.firstStartupCompleted) {
        welcomeOverlay.style.display = 'flex';
    } else {
        welcomeOverlay.style.display = 'none';
    }
    
    // Initial UI updates
    populatePrinterDropdown();
    renderPrinters();
    calculateCurrentPrint();
    updateDashboardStats();
    renderHistory();
    renderSpools();
    populateSaleProjectDropdown();
    renderSales();
    renderSalesDashboard();
}

// Toast notification helper
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// -------------------------------------------------------------
// TAB NAVIGATION
// -------------------------------------------------------------
function setupTabNavigation() {
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            switchToTab(targetTab);
        });
    });
}

function switchToTab(tabId) {
    tabs.forEach(t => {
        if (t.getAttribute('data-tab') === tabId) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });

    tabContents.forEach(content => {
        if (content.id === `${tabId}-tab`) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });

    // Refresh views on active tab changes
    if (tabId === 'history') {
        updateDashboardStats();
        renderHistory();
    } else if (tabId === 'spools') {
        loadSpools().then(() => renderSpools());
    } else if (tabId === 'sales') {
        populateSaleProjectDropdown();
        renderSales();
        renderSalesDashboard();
    }
}

// -------------------------------------------------------------
// LOCALIZATION (IT/EN)
// -------------------------------------------------------------
function applyLanguage(lang) {
    settings.language = lang || 'it';
    
    // Update active class on language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Translate standard text contents
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key] !== undefined) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key] !== undefined) {
            el.placeholder = translations[lang][key];
        }
    });
    
    // Rerender lists/views to reflect the active language
    updateHeaderGreeting();
}

// -------------------------------------------------------------
// STORAGE & LOAD/SAVE CONFIGS
// -------------------------------------------------------------
async function loadSettings() {
    try {
        const savedSettings = await window.pywebview.api.get_settings();
        if (savedSettings && Object.keys(savedSettings).length > 0) {
            settings = savedSettings;
        } else {
            // Save initial defaults
            await window.pywebview.api.save_settings(settings);
        }
    } catch (e) {
        console.error("Failed to load settings", e);
    }
    if (!settings.language) {
        settings.language = 'it';
    }
    applyLanguage(settings.language);
    populateSettingsInputs();
    updateSettingsPreviews();
}

function populateSettingsInputs() {
    settingUserNameInput.value = settings.userName || '';
    setPrinterCost.value = settings.printerCost;
    setPrinterLifetime.value = settings.printerLifetime;
    setPrinterPower.value = settings.printerPower;
    setEnergyCost.value = settings.energyCost;
    setSpoolCost.value = settings.spoolCost;
    setSpoolWeight.value = settings.spoolWeight;
    setMarkupDefault.value = settings.markupDefault;
    setMarkupDefaultVal.textContent = parseFloat(settings.markupDefault).toFixed(1) + 'x';
    
    // Set custom markup slider standard initial value
    customMarkupSlider.value = settings.markupDefault;
    customMarkupVal.textContent = parseFloat(settings.markupDefault).toFixed(1) + 'x';
}

async function saveSettings() {
    settings.printerCost = parseFloat(setPrinterCost.value) || 0;
    settings.printerLifetime = parseInt(setPrinterLifetime.value) || 1;
    settings.printerPower = parseFloat(setPrinterPower.value) || 0;
    settings.energyCost = parseFloat(setEnergyCost.value) || 0;
    settings.spoolCost = parseFloat(setSpoolCost.value) || 0;
    settings.spoolWeight = parseFloat(setSpoolWeight.value) || 1;
    settings.markupDefault = parseFloat(setMarkupDefault.value) || 3.0;

    try {
        await window.pywebview.api.save_settings(settings);
        updateSettingsPreviews();
        calculateCurrentPrint(); // Recalculate based on new settings
        showToast("toast-settings-saved");
    } catch (e) {
        console.error("Failed to save settings", e);
        showToast("toast-settings-error");
    }
}

function updateHeaderGreeting() {
    const greetingDesc = document.getElementById('header-greeting-desc');
    if (greetingDesc) {
        const userName = settings.userName || '';
        if (settings.language === 'en') {
            greetingDesc.innerHTML = `Hello<span id="header-user-name">${userName ? ', ' + escapeHTML(userName) : ''}</span>! Enter the parameters to instantly calculate production and retail costs.`;
        } else {
            greetingDesc.innerHTML = `Ciao<span id="header-user-name">${userName ? ', ' + escapeHTML(userName) : ''}</span>! Inserisci i parametri per calcolare istantaneamente i costi di produzione e di vendita.`;
        }
    }
}

function updateSettingsPreviews() {
    const printerCost = parseFloat(setPrinterCost.value) || 0;
    const printerLifetime = parseInt(setPrinterLifetime.value) || 1;
    const printerPower = parseFloat(setPrinterPower.value) || 0;
    const energyCost = parseFloat(setEnergyCost.value) || 0;

    const wearHourly = printerCost / printerLifetime;
    const energyHourly = (printerPower / 1000) * energyCost;

    calcWearHourly.textContent = `€ ${wearHourly.toFixed(3)} / ora`;
    calcEnergyHourly.textContent = `€ ${energyHourly.toFixed(3)} / ora`;
}

async function loadSpools() {
    try {
        spools = await window.pywebview.api.get_spools();
    } catch (e) {
        console.error("Failed to load spools list", e);
        spools = [];
    }
    populateSpoolDropdown();
}

async function loadHistory() {
    try {
        history = await window.pywebview.api.get_history();
    } catch (e) {
        console.error("Failed to load print history", e);
        history = [];
    }
}

// -------------------------------------------------------------
// MULTI-SPOOL DROPDOWN POPULATION
// -------------------------------------------------------------
function populateSpoolDropdown() {
    const currentValue = selectSpool ? selectSpool.value : 'default';
    
    // Clear select, keep static default and custom
    selectSpool.innerHTML = `
        <option value="default">Bobina Standard (Impostazioni: €${parseFloat(settings.spoolCost).toFixed(2)} - ${settings.spoolWeight}g)</option>
    `;

    // Append database spools
    spools.forEach(spool => {
        const option = document.createElement('option');
        option.value = spool.id;
        option.textContent = `${spool.brand} - ${spool.material} (€${parseFloat(spool.cost).toFixed(2)} / ${spool.weight}g)`;
        selectSpool.appendChild(option);
    });

    // Add manual custom option
    const customOpt = document.createElement('option');
    customOpt.value = 'custom';
    customOpt.textContent = 'Inserisci bobina personalizzata...';
    selectSpool.appendChild(customOpt);

    // Keep active selection if it still exists
    const options = Array.from(selectSpool.options).map(o => o.value);
    if (options.includes(currentValue)) {
        selectSpool.value = currentValue;
    } else {
        selectSpool.value = 'default';
    }
}

// -------------------------------------------------------------
// CALCULATOR BUSINESS LOGIC & EVENT LISTENERS
// -------------------------------------------------------------
function setupCalculatorEvents() {
    // Basic inputs changes update results instantly and clear manual price overrides
    [printWeightInput, printHoursInput, printMinsInput, customSpoolCostInput, customSpoolWeightInput, selectPrinter, selectSpool, useCustomMarkupChk, customMarkupSlider].forEach(input => {
        if (input) {
            input.addEventListener('input', () => {
                overrideRetailPrice = null;
                calculateCurrentPrint();
            });
            input.addEventListener('change', () => {
                overrideRetailPrice = null;
                calculateCurrentPrint();
            });
        }
    });

    if (resRetailPrice) {
        resRetailPrice.addEventListener('input', () => {
            overrideRetailPrice = parseFloat(resRetailPrice.value);
            if (isNaN(overrideRetailPrice)) {
                overrideRetailPrice = null;
            }
            calculateCurrentPrint();
        });
    }

    // Dropdown spool selection toggle
    selectSpool.addEventListener('change', () => {
        if (selectSpool.value === 'custom') {
            customSpoolFieldsWrapper.style.display = 'block';
            customSpoolCostInput.value = settings.spoolCost;
            customSpoolWeightInput.value = settings.spoolWeight;
        } else {
            customSpoolFieldsWrapper.style.display = 'none';
        }
        calculateCurrentPrint();
    });

    // Image Upload compression logic (Canvas Offline)
    projectImageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                // Resize logic using Canvas
                const canvas = document.createElement('canvas');
                const maxDim = 300; // max size in pixels
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > maxDim) {
                        height = Math.round((height * maxDim) / width);
                        width = maxDim;
                    }
                } else {
                    if (height > maxDim) {
                        width = Math.round((width * maxDim) / height);
                        height = maxDim;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Convert to compressed base64 JPEG (~15-30KB size)
                currentProjectImageData = canvas.toDataURL('image/jpeg', 0.7);
                
                // Show Thumbnail Preview UI
                projectImagePreview.style.backgroundImage = `url(${currentProjectImageData})`;
                projectImagePreview.classList.add('has-image');
                projectImageClear.style.display = 'inline-block';
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    });

    // Image Clear action
    projectImageClear.addEventListener('click', () => {
        projectImageInput.value = '';
        currentProjectImageData = null;
        projectImagePreview.style.backgroundImage = 'none';
        projectImagePreview.classList.remove('has-image');
        projectImageClear.style.display = 'none';
    });

    // Custom Markup toggle
    useCustomMarkupChk.addEventListener('change', () => {
        if (useCustomMarkupChk.checked) {
            customMarkupSlider.value = settings.markupDefault;
            customMarkupVal.textContent = parseFloat(settings.markupDefault).toFixed(1) + 'x';
        }
        calculateCurrentPrint();
    });

    // Custom Markup Slider
    customMarkupSlider.addEventListener('input', () => {
        customMarkupVal.textContent = parseFloat(customMarkupSlider.value).toFixed(1) + 'x';
        calculateCurrentPrint();
    });

    // Cancel Edit Button
    cancelEditBtn.addEventListener('click', () => {
        cancelEditProject();
    });

    // Form submission (Save / Edit project)
    calcForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const calculation = getCalculations();
        if (!calculation) return;

        let finalRetailPrice = calculation.retailPrice;
        let finalProfit = calculation.profit;
        let finalMarkupFactor = calculation.markupFactor;

        if (overrideRetailPrice !== null) {
            finalRetailPrice = overrideRetailPrice;
            finalProfit = finalRetailPrice - calculation.costTotalProduction;
            finalMarkupFactor = calculation.costTotalProduction > 0 ? (finalRetailPrice / calculation.costTotalProduction) : 0;
        }

        const isEditing = !!editingProjectId;
        const newProject = {
            id: isEditing ? editingProjectId : ('proj_' + Date.now()),
            date: isEditing ? (history.find(p => p.id === editingProjectId)?.date || new Date().toISOString()) : new Date().toISOString(),
            name: projectNameInput.value.trim() || 'Stampa 3D Senza Nome',
            weight: calculation.weight,
            timeHours: calculation.timeHours,
            timeMins: calculation.timeMins,
            timeTotalHours: calculation.timeTotalHours,
            costs: {
                material: calculation.costMaterial,
                hardware: calculation.costHardware,
                energy: calculation.costEnergy,
                totalProduction: calculation.costTotalProduction
            },
            markupFactor: finalMarkupFactor,
            retailPrice: finalRetailPrice,
            profit: finalProfit,
            link: projectLinkInput.value.trim() || null,
            image: currentProjectImageData || null,
            spoolId: selectSpool.value,
            printerId: selectPrinter.value
        };

        try {
            await window.pywebview.api.add_project(newProject);
            
            if (isEditing) {
                const idx = history.findIndex(p => p.id === editingProjectId);
                if (idx !== -1) {
                    history[idx] = newProject;
                }
                editingProjectId = null;
                showToast("Progetto modificato con successo!");
            } else {
                history.push(newProject);
                showToast("Progetto salvato con successo nello storico!");
            }
            
            // Reset inputs, presets, image previews, buttons
            projectNameInput.value = '';
            printWeightInput.value = '';
            printHoursInput.value = '';
            printMinsInput.value = '';
            projectLinkInput.value = '';
            projectImageInput.value = '';
            currentProjectImageData = null;
            projectImagePreview.style.backgroundImage = 'none';
            projectImagePreview.classList.remove('has-image');
            projectImageClear.style.display = 'none';
            useCustomMarkupChk.checked = false;
            selectSpool.value = 'default';
            customSpoolFieldsWrapper.style.display = 'none';
            if (printers.length > 0) {
                selectPrinter.value = printers[0].id;
            }

            const saveBtnSpan = document.querySelector('#save-print-btn span');
            if (saveBtnSpan) saveBtnSpan.textContent = 'Salva Progetto';

            cancelEditBtn.style.display = 'none';
            
            updateDashboardStats();
            
            // Reload spools database to get updated spool weights
            await loadSpools();
            renderSpools();
            
            // Re-load and render sales to synchronize any modifications
            if (typeof loadSales === 'function') {
                await loadSales();
            }
            
            switchToTab('history');
        } catch (err) {
            console.error("Failed to save project", err);
            showToast("Errore durante il salvataggio del progetto!");
        }
    });
}

function startEditProject(project) {
    editingProjectId = project.id;
    
    // Fill the inputs in the calculator tab
    projectNameInput.value = project.name;
    printWeightInput.value = project.weight;
    printHoursInput.value = project.timeHours;
    printMinsInput.value = project.timeMins;
    projectLinkInput.value = project.link || '';
    
    // Handle image preview
    if (project.image) {
        currentProjectImageData = project.image;
        projectImagePreview.style.backgroundImage = `url('${project.image}')`;
        projectImagePreview.classList.add('has-image');
        projectImageClear.style.display = 'block';
    } else {
        currentProjectImageData = null;
        projectImagePreview.style.backgroundImage = 'none';
        projectImagePreview.classList.remove('has-image');
        projectImageClear.style.display = 'none';
    }
    
    // Handle markup
    if (project.markupFactor !== settings.markupDefault) {
        useCustomMarkupChk.checked = true;
        customMarkupSlider.value = project.markupFactor;
        customMarkupVal.textContent = parseFloat(project.markupFactor).toFixed(1) + 'x';
    } else {
        useCustomMarkupChk.checked = false;
    }

    // Handle spool selection
    if (project.spoolId) {
        selectSpool.value = project.spoolId;
        if (project.spoolId === 'custom') {
            customSpoolFieldsWrapper.style.display = 'block';
            customSpoolCostInput.value = settings.spoolCost;
            customSpoolWeightInput.value = settings.spoolWeight;
        } else {
            customSpoolFieldsWrapper.style.display = 'none';
        }
    } else {
        selectSpool.value = 'default';
        customSpoolFieldsWrapper.style.display = 'none';
    }

    // Handle printer selection
    if (project.printerId) {
        selectPrinter.value = project.printerId;
    } else if (printers.length > 0) {
        selectPrinter.value = printers[0].id;
    }
    
    // Update the button text to show we are editing
    const saveBtnSpan = document.querySelector('#save-print-btn span');
    if (saveBtnSpan) saveBtnSpan.textContent = 'Salva Modifiche';
    
    // Show the cancel button
    cancelEditBtn.style.display = 'inline-flex';
    
    // Set manual override price
    overrideRetailPrice = project.retailPrice;

    // Recalculate cost display
    calculateCurrentPrint();
    
    // Switch to calculator tab
    switchToTab('calculator');
}

function cancelEditProject() {
    editingProjectId = null;
    
    // Clear inputs
    projectNameInput.value = '';
    printWeightInput.value = '';
    printHoursInput.value = '';
    printMinsInput.value = '';
    projectLinkInput.value = '';
    projectImageInput.value = '';
    currentProjectImageData = null;
    projectImagePreview.style.backgroundImage = 'none';
    projectImagePreview.classList.remove('has-image');
    projectImageClear.style.display = 'none';
    useCustomMarkupChk.checked = false;
    selectSpool.value = 'default';
    customSpoolFieldsWrapper.style.display = 'none';
    if (printers.length > 0) {
        selectPrinter.value = printers[0].id;
    }
    
    // Reset save button text
    const saveBtnSpan = document.querySelector('#save-print-btn span');
    if (saveBtnSpan) saveBtnSpan.textContent = 'Salva Progetto';
    
    // Hide cancel button
    cancelEditBtn.style.display = 'none';
    
    // Clear manual override price
    overrideRetailPrice = null;

    // Recalculate
    calculateCurrentPrint();
}

function getCalculations() {
    const weight = parseFloat(printWeightInput.value);
    const hours = parseInt(printHoursInput.value) || 0;
    const mins = parseInt(printMinsInput.value) || 0;

    if (isNaN(weight) && hours === 0 && mins === 0) {
        return null;
    }

    const valWeight = isNaN(weight) ? 0 : weight;
    const timeTotalHours = hours + (mins / 60);

    // Filament configuration logic
    let spoolCost = settings.spoolCost;
    let spoolWeight = settings.spoolWeight;

    const spoolSelection = selectSpool.value;
    if (spoolSelection === 'custom') {
        spoolCost = parseFloat(customSpoolCostInput.value) || settings.spoolCost;
        spoolWeight = parseFloat(customSpoolWeightInput.value) || settings.spoolWeight;
    } else if (spoolSelection !== 'default') {
        // Find spool in database
        const activeSpool = spools.find(s => s.id === spoolSelection);
        if (activeSpool) {
            spoolCost = activeSpool.cost;
            spoolWeight = activeSpool.weight;
        }
    }

    // Cost 1: Filament
    const costMaterial = (valWeight / spoolWeight) * spoolCost;

    // Cost 2: Hardware Wear (Ammortamento)
    let printerCost = settings.printerCost;
    let printerLifetime = settings.printerLifetime;
    let printerPower = settings.printerPower;

    const printerSelection = selectPrinter ? selectPrinter.value : null;
    if (printerSelection) {
        const activePrinter = printers.find(p => p.id === printerSelection);
        if (activePrinter) {
            printerCost = activePrinter.cost;
            printerLifetime = activePrinter.lifetime;
            printerPower = activePrinter.power;
        }
    }

    const wearRate = printerCost / printerLifetime;
    const costHardware = wearRate * timeTotalHours;

    // Cost 3: Electricity Cost
    const kwPower = printerPower / 1000;
    const costEnergy = kwPower * timeTotalHours * settings.energyCost;

    // Totals
    const costTotalProduction = costMaterial + costHardware + costEnergy;

    // Markup Factor
    let markupFactor = settings.markupDefault;
    if (useCustomMarkupChk.checked) {
        markupFactor = parseFloat(customMarkupSlider.value) || settings.markupDefault;
    }

    const retailPrice = costTotalProduction * markupFactor;
    const profit = retailPrice - costTotalProduction;

    return {
        weight: valWeight,
        timeHours: hours,
        timeMins: mins,
        timeTotalHours: timeTotalHours,
        costMaterial: costMaterial,
        costHardware: costHardware,
        costEnergy: costEnergy,
        costTotalProduction: costTotalProduction,
        markupFactor: markupFactor,
        retailPrice: retailPrice,
        profit: profit
    };
}

function calculateCurrentPrint() {
    const calc = getCalculations();

    if (!calc) {
        // Reset display
        if (resRetailPrice) resRetailPrice.value = '0.00';
        resProductionCost.textContent = '€ 0,00';
        resProfit.textContent = '€ 0,00';
        resCostMaterial.textContent = '€ 0,00';
        resCostHardware.textContent = '€ 0,00';
        resCostEnergy.textContent = '€ 0,00';
        chartTotalValue.textContent = '€ 0,00';
        resMarkupFactor.textContent = `Ricarico: ${parseFloat(settings.markupDefault).toFixed(1)}x`;
        
        updateSvgChart(0, 0, 0);
        return;
    }

    const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // Update Text Elements
    resProductionCost.textContent = fmt(calc.costTotalProduction);
    resCostMaterial.textContent = fmt(calc.costMaterial);
    resCostHardware.textContent = fmt(calc.costHardware);
    resCostEnergy.textContent = fmt(calc.costEnergy);
    chartTotalValue.textContent = fmt(calc.costTotalProduction);
    updateSvgChart(calc.costMaterial, calc.costHardware, calc.costEnergy);

    // Apply manual price override if present
    if (overrideRetailPrice !== null) {
        if (resRetailPrice && document.activeElement !== resRetailPrice) {
            resRetailPrice.value = overrideRetailPrice.toFixed(2);
        }
        const profit = overrideRetailPrice - calc.costTotalProduction;
        const markup = calc.costTotalProduction > 0 ? (overrideRetailPrice / calc.costTotalProduction) : 0;
        resProfit.textContent = fmt(profit);
        resMarkupFactor.textContent = `Ricarico: ${markup.toFixed(1)}x`;
    } else {
        if (resRetailPrice) {
            resRetailPrice.value = calc.retailPrice.toFixed(2);
        }
        resProfit.textContent = fmt(calc.profit);
        resMarkupFactor.textContent = `Ricarico: ${parseFloat(calc.markupFactor).toFixed(1)}x`;
    }
}

function updateSvgChart(material, hardware, energy) {
    const total = material + hardware + energy;
    if (total === 0) {
        segMaterial.setAttribute('stroke-dasharray', '0, 100');
        segHardware.setAttribute('stroke-dasharray', '0, 100');
        segEnergy.setAttribute('stroke-dasharray', '0, 100');
        return;
    }

    const pMaterial = (material / total) * 100;
    const pHardware = (hardware / total) * 100;
    const pEnergy = (energy / total) * 100;

    segMaterial.setAttribute('stroke-dasharray', `${pMaterial.toFixed(2)}, 100`);
    segMaterial.setAttribute('stroke-dashoffset', '0');

    segHardware.setAttribute('stroke-dasharray', `${pHardware.toFixed(2)}, 100`);
    segHardware.setAttribute('stroke-dashoffset', `-${pMaterial.toFixed(2)}`);

    segEnergy.setAttribute('stroke-dasharray', `${pEnergy.toFixed(2)}, 100`);
    segEnergy.setAttribute('stroke-dashoffset', `-${(pMaterial + pHardware).toFixed(2)}`);
}

// -------------------------------------------------------------
// SETTINGS BUSINESS LOGIC
// -------------------------------------------------------------
function setupSettingsEvents() {
    [setPrinterCost, setPrinterLifetime, setPrinterPower, setEnergyCost].forEach(input => {
        input.addEventListener('input', updateSettingsPreviews);
    });

    setMarkupDefault.addEventListener('input', () => {
        setMarkupDefaultVal.textContent = parseFloat(setMarkupDefault.value).toFixed(1) + 'x';
    });

    saveSettingsBtn.addEventListener('click', saveSettings);

    resetSettingsBtn.addEventListener('click', async () => {
        const confirmMsg = settings.language === 'en'
            ? "Are you sure you want to reset all calculations preferences to standard values?"
            : "Sei sicuro di voler ripristinare tutti i parametri di calcolo ai valori standard?";
        if (confirm(confirmMsg)) {
            settings = {
                ...settings,
                printerCost: 500,
                printerLifetime: 5000,
                printerPower: 150,
                energyCost: 0.25,
                spoolCost: 20.00,
                spoolWeight: 1000,
                markupDefault: 3.0
            };
            try {
                await window.pywebview.api.save_settings(settings);
                populateSettingsInputs();
                updateSettingsPreviews();
                calculateCurrentPrint();
                showToast("toast-pref-reset");
            } catch (e) {
                console.error("Failed to reset settings", e);
                showToast("toast-pref-reset-error");
            }
        }
    });

    // Save app settings (System Settings)
    if (saveAppSettingsBtn) {
        saveAppSettingsBtn.addEventListener('click', async () => {
            settings.userName = settingUserNameInput.value.trim();
            try {
                await window.pywebview.api.save_settings(settings);
                updateHeaderGreeting();
                showToast("toast-settings-saved");
            } catch (e) {
                console.error("Failed to save app settings", e);
                showToast("toast-settings-error");
            }
        });
    }

    // Factory Reset
    if (factoryResetBtn) {
        factoryResetBtn.addEventListener('click', async () => {
            const confirmMsg = settings.language === 'en'
                ? "WARNING: This operation will permanently delete ALL application data (projects, sales, spools, printers, and settings) and restart the initial setup. Do you want to proceed?"
                : "ATTENZIONE: Questa operazione eliminerà permanentemente TUTTI i dati dell'applicazione (progetti, vendite, bobine, stampanti e impostazioni) e riavvierà la configurazione iniziale. Vuoi procedere?";
            if (confirm(confirmMsg)) {
                try {
                    await window.pywebview.api.reset_database();
                    
                    // Reset local variables
                    history = [];
                    sales = [];
                    spools = [];
                    printers = [];
                    
                    // Reset settings to defaults but keep the current language preferred
                    const currentLang = settings.language || 'it';
                    settings = {
                        printerCost: 500,
                        printerLifetime: 5000,
                        printerPower: 150,
                        energyCost: 0.25,
                        spoolCost: 20.00,
                        spoolWeight: 1000,
                        markupDefault: 3.0,
                        userName: "",
                        firstStartupCompleted: false,
                        language: currentLang
                    };
                    
                    await window.pywebview.api.save_settings(settings);
                    await initializeAppState();
                    
                    // Clear inputs in welcome wizard
                    if (welcomeUsername) welcomeUsername.value = '';
                    if (welcomePrinterSelect) welcomePrinterSelect.value = '';
                    if (welcomePrinterSpecsWrapper) welcomePrinterSpecsWrapper.style.display = 'none';
                    if (welcomePrinterName) welcomePrinterName.value = '';
                    if (welcomePrinterCost) welcomePrinterCost.value = '';
                    if (welcomePrinterLifetime) welcomePrinterLifetime.value = '';
                    if (welcomePrinterPower) welcomePrinterPower.value = '';
                    
                    // Show welcome wizard
                    welcomeOverlay.style.display = 'flex';
                    
                    const successMsg = settings.language === 'en'
                        ? "Application reset to factory defaults!"
                        : "Applicazione resettata allo stato iniziale!";
                    showToast(successMsg);
                } catch (e) {
                    console.error("Failed to factory reset", e);
                    const errMsg = settings.language === 'en'
                        ? "Error during factory reset!"
                        : "Errore durante il ripristino dei dati!";
                    showToast(errMsg);
                }
            }
        });
    }

    // Language buttons handler (both for welcome wizard and settings tab)
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            applyLanguage(lang);
        });
    });
}

function setupWelcomeEvents() {
    if (!welcomeForm) return;

    welcomePrinterSelect.addEventListener('change', () => {
        const choice = welcomePrinterSelect.value;
        if (!choice) {
            welcomePrinterSpecsWrapper.style.display = 'none';
            return;
        }

        welcomePrinterSpecsWrapper.style.display = 'block';

        if (choice === 'bambu-p1s') {
            welcomePrinterName.value = 'Bambu Lab P1S';
            welcomePrinterCost.value = 700;
            welcomePrinterLifetime.value = 8000;
            welcomePrinterPower.value = 150;
        } else if (choice === 'bambu-x1c') {
            welcomePrinterName.value = 'Bambu Lab X1C';
            welcomePrinterCost.value = 1200;
            welcomePrinterLifetime.value = 10000;
            welcomePrinterPower.value = 200;
        } else if (choice === 'bambu-a1') {
            welcomePrinterName.value = 'Bambu Lab A1';
            welcomePrinterCost.value = 420;
            welcomePrinterLifetime.value = 6000;
            welcomePrinterPower.value = 130;
        } else if (choice === 'bambu-a1-mini') {
            welcomePrinterName.value = 'Bambu Lab A1 Mini';
            welcomePrinterCost.value = 250;
            welcomePrinterLifetime.value = 5000;
            welcomePrinterPower.value = 100;
        } else if (choice === 'creality-ender3v3') {
            welcomePrinterName.value = 'Creality Ender 3 V3';
            welcomePrinterCost.value = 220;
            welcomePrinterLifetime.value = 4000;
            welcomePrinterPower.value = 120;
        } else if (choice === 'creality-k1') {
            welcomePrinterName.value = 'Creality K1';
            welcomePrinterCost.value = 550;
            welcomePrinterLifetime.value = 8000;
            welcomePrinterPower.value = 180;
        } else if (choice === 'prusa-mk4') {
            welcomePrinterName.value = 'Prusa MK4';
            welcomePrinterCost.value = 890;
            welcomePrinterLifetime.value = 10000;
            welcomePrinterPower.value = 150;
        } else if (choice === 'prusa-mini') {
            welcomePrinterName.value = 'Prusa MINI+';
            welcomePrinterCost.value = 450;
            welcomePrinterLifetime.value = 8000;
            welcomePrinterPower.value = 120;
        } else if (choice === 'elegoo-nep4') {
            welcomePrinterName.value = 'Elegoo Neptune 4';
            welcomePrinterCost.value = 260;
            welcomePrinterLifetime.value = 5000;
            welcomePrinterPower.value = 150;
        } else if (choice === 'anycubic-k3') {
            welcomePrinterName.value = 'Anycubic Kobra 3';
            welcomePrinterCost.value = 350;
            welcomePrinterLifetime.value = 6000;
            welcomePrinterPower.value = 150;
        } else if (choice === 'custom') {
            welcomePrinterName.value = '';
            welcomePrinterCost.value = '';
            welcomePrinterLifetime.value = '';
            welcomePrinterPower.value = '';
        }
    });

    welcomeForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        try {
            // Factory Reset database for fresh first startup
            await window.pywebview.api.reset_database();

            // Reset local states in memory
            history = [];
            sales = [];
            spools = [];
            printers = [];

            // Set settings
            settings.firstStartupCompleted = true;
            settings.userName = welcomeUsername.value.trim();
            settings.markupDefault = parseFloat(welcomeMarkup.value) || 3.0;
            settings.energyCost = parseFloat(welcomeEnergy.value) || 0.25;

            const pCost = parseFloat(welcomePrinterCost.value) || 500;
            const pLifetime = parseInt(welcomePrinterLifetime.value) || 5000;
            const pPower = parseFloat(welcomePrinterPower.value) || 150;
            const pName = welcomePrinterName.value.trim() || 'Stampante';

            settings.printerCost = pCost;
            settings.printerLifetime = pLifetime;
            settings.printerPower = pPower;

            // Save settings
            await window.pywebview.api.save_settings(settings);

            // Save selected printer profile
            const printerProfile = {
                id: 'printer_' + Date.now(),
                name: pName,
                cost: pCost,
                lifetime: pLifetime,
                power: pPower
            };
            await window.pywebview.api.add_printer(printerProfile);

            // Re-load and initialize state in app
            await initializeAppState();

            welcomeOverlay.style.display = 'none';
            showToast("Applicazione pronta!");
        } catch (err) {
            console.error("Welcome submit error", err);
            showToast("Errore durante l'inizializzazione!");
        }
    });
}

// -------------------------------------------------------------
// PRINTERS PROFILE MANAGEMENT
// -------------------------------------------------------------
async function loadPrinters() {
    try {
        printers = await window.pywebview.api.get_printers();
    } catch (e) {
        console.error("Failed to load printers", e);
        printers = [];
    }
}

function populatePrinterDropdown() {
    if (!selectPrinter) return;
    const currentValue = selectPrinter.value;
    
    // Clear select
    selectPrinter.innerHTML = '';
    
    printers.forEach(printer => {
        const option = document.createElement('option');
        option.value = printer.id;
        option.textContent = `${printer.name} (Consumo: ${printer.power}W)`;
        selectPrinter.appendChild(option);
    });
    
    const options = Array.from(selectPrinter.options).map(o => o.value);
    if (options.includes(currentValue)) {
        selectPrinter.value = currentValue;
    } else if (printers.length > 0) {
        selectPrinter.value = printers[0].id;
    }
}

function renderPrinters() {
    if (!printersTbody) return;
    printersTbody.innerHTML = '';
    
    if (printers.length === 0) {
        printersTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="5" style="text-align: center; padding: 20px; color: var(--text-muted);">
                    Nessun profilo stampante configurato.
                </td>
            </tr>
        `;
        return;
    }
    
    printers.forEach(printer => {
        const tr = document.createElement('tr');
        
        const isDefault = printer.id === 'printer_default';
        
        tr.innerHTML = `
            <td><span style="font-weight:600;">${escapeHTML(printer.name)}</span></td>
            <td>€ ${parseFloat(printer.cost).toFixed(2)}</td>
            <td>${printer.lifetime} h</td>
            <td>${printer.power} W</td>
            <td>
                <div class="actions-cell">
                    ${isDefault ? `<span style="color: var(--text-muted); font-size: 0.8rem;">Predefinita</span>` : ''}
                    ${!isDefault && printers.length > 1 ? `
                        <button class="btn-icon delete-printer-btn" data-id="${printer.id}" title="Rimuovi Stampante">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                <line x1="10" y1="11" x2="10" y2="17"></line>
                                <line x1="14" y1="11" x2="14" y2="17"></line>
                            </svg>
                        </button>
                    ` : ''}
                </div>
            </td>
        `;
        
        const delBtn = tr.querySelector('.delete-printer-btn');
        if (delBtn) {
            delBtn.addEventListener('click', () => {
                deletePrinter(printer.id, printer.name);
            });
        }
        
        printersTbody.appendChild(tr);
    });
}

async function deletePrinter(id, name) {
    const confirmMsg = settings.language === 'en'
        ? `Are you sure you want to delete printer "${name}"?`
        : `Sei sicuro di voler eliminare la stampante "${name}"?`;
    if (confirm(confirmMsg)) {
        try {
            await window.pywebview.api.delete_printer(id);
            printers = printers.filter(p => p.id !== id);
            populatePrinterDropdown();
            renderPrinters();
            calculateCurrentPrint();
            showToast("toast-printer-removed");
        } catch (err) {
            console.error("Failed to delete printer", err);
            showToast("toast-printer-remove-error");
        }
    }
}

function setupPrinterEvents() {
    if (!printerForm) return;

    if (printerSelectProfile) {
        printerSelectProfile.addEventListener('change', () => {
            const choice = printerSelectProfile.value;
            if (!choice) {
                printerSpecsWrapper.style.display = 'none';
                return;
            }

            printerSpecsWrapper.style.display = 'block';

            if (choice === 'bambu-p1s') {
                printerNameInput.value = 'Bambu Lab P1S';
                printerCostInput.value = 700;
                printerLifetimeInput.value = 8000;
                printerPowerInput.value = 150;
            } else if (choice === 'bambu-x1c') {
                printerNameInput.value = 'Bambu Lab X1C';
                printerCostInput.value = 1200;
                printerLifetimeInput.value = 10000;
                printerPowerInput.value = 200;
            } else if (choice === 'bambu-a1') {
                printerNameInput.value = 'Bambu Lab A1';
                printerCostInput.value = 420;
                printerLifetimeInput.value = 6000;
                printerPowerInput.value = 130;
            } else if (choice === 'bambu-a1-mini') {
                printerNameInput.value = 'Bambu Lab A1 Mini';
                printerCostInput.value = 250;
                printerLifetimeInput.value = 5000;
                printerPowerInput.value = 100;
            } else if (choice === 'creality-ender3v3') {
                printerNameInput.value = 'Creality Ender 3 V3';
                printerCostInput.value = 220;
                printerLifetimeInput.value = 4000;
                printerPowerInput.value = 120;
            } else if (choice === 'creality-k1') {
                printerNameInput.value = 'Creality K1';
                printerCostInput.value = 550;
                printerLifetimeInput.value = 8000;
                printerPowerInput.value = 180;
            } else if (choice === 'prusa-mk4') {
                printerNameInput.value = 'Prusa MK4';
                printerCostInput.value = 890;
                printerLifetimeInput.value = 10000;
                printerPowerInput.value = 150;
            } else if (choice === 'prusa-mini') {
                printerNameInput.value = 'Prusa MINI+';
                printerCostInput.value = 450;
                printerLifetimeInput.value = 8000;
                printerPowerInput.value = 120;
            } else if (choice === 'elegoo-nep4') {
                printerNameInput.value = 'Elegoo Neptune 4';
                printerCostInput.value = 260;
                printerLifetimeInput.value = 5000;
                printerPowerInput.value = 150;
            } else if (choice === 'anycubic-k3') {
                printerNameInput.value = 'Anycubic Kobra 3';
                printerCostInput.value = 350;
                printerLifetimeInput.value = 6000;
                printerPowerInput.value = 150;
            } else if (choice === 'custom') {
                printerNameInput.value = '';
                printerCostInput.value = '';
                printerLifetimeInput.value = '';
                printerPowerInput.value = '';
            }
        });
    }

    printerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const newPrinter = {
            id: 'printer_' + Date.now(),
            name: printerNameInput.value.trim(),
            cost: parseFloat(printerCostInput.value) || 0,
            lifetime: parseInt(printerLifetimeInput.value) || 1,
            power: parseFloat(printerPowerInput.value) || 0
        };
        
        try {
            await window.pywebview.api.add_printer(newPrinter);
            printers.push(newPrinter);
            populatePrinterDropdown();
            renderPrinters();
            calculateCurrentPrint();
            
            // Reset fields
            printerNameInput.value = '';
            printerCostInput.value = '';
            printerLifetimeInput.value = '';
            printerPowerInput.value = '';
            if (printerSelectProfile) printerSelectProfile.value = '';
            if (printerSpecsWrapper) printerSpecsWrapper.style.display = 'none';
            
            showToast("toast-printer-added");
        } catch (err) {
            console.error("Failed to add printer", err);
            showToast("toast-printer-add-error");
        }
    });
}

// -------------------------------------------------------------
// SPOOLS INVENTORY EVENTS & RENDERERS
// -------------------------------------------------------------
function setupSpoolsEvents() {
    spoolForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const newSpool = {
            id: 'spool_' + Date.now(),
            brand: spoolBrandInput.value.trim(),
            material: spoolMaterialInput.value.trim(),
            weight: parseInt(spoolWeightInput.value) || 1000,
            cost: parseFloat(spoolCostInput.value) || 20.00,
            link: spoolLinkInput.value.trim() || null
        };

        try {
            await window.pywebview.api.add_spool(newSpool);
            spools.push(newSpool);
            populateSpoolDropdown();
            renderSpools();
            
            // Reset Form
            spoolBrandInput.value = '';
            spoolMaterialInput.value = '';
            spoolWeightInput.value = '1000';
            spoolCostInput.value = '';
            spoolLinkInput.value = '';

            showToast("Bobina aggiunta all'inventario!");
        } catch (err) {
            console.error("Failed to add spool", err);
            showToast("Errore durante il salvataggio della bobina!");
        }
    });
}

function renderSpools() {
    spoolsTbody.innerHTML = '';

    if (spools.length === 0) {
        spoolsTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="5">
                    <div class="empty-state-content">
                        <p>Nessuna bobina registrata nel magazzino.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    spools.forEach(spool => {
        const tr = document.createElement('tr');
        
        // Render link if present
        let linkCell = `<span style="color: var(--text-muted);">-</span>`;
        if (spool.link) {
            linkCell = `
                <a href="${spool.link}" target="_blank" class="project-link-btn" title="Acquista Nuovamente">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                </a>
            `;
        }

        const remaining = spool.remainingWeight !== undefined ? spool.remainingWeight : spool.weight;
        const pct = Math.max(0, Math.min(100, Math.round((remaining / spool.weight) * 100)));

        tr.innerHTML = `
            <td>
                <span style="font-weight:600;">${escapeHTML(spool.brand)}</span>
                <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${escapeHTML(spool.material)}</div>
            </td>
            <td>
                <div class="spool-level-container">
                    <div class="spool-level-text">${remaining.toFixed(0)}g / ${spool.weight}g (${pct}%)</div>
                    <div class="spool-level-bar">
                        <div class="spool-level-fill" style="width: ${pct}%"></div>
                    </div>
                </div>
            </td>
            <td style="font-weight:600; color:var(--accent);">€ ${parseFloat(spool.cost).toFixed(2)}</td>
            <td>${linkCell}</td>
            <td>
                <div class="actions-cell">
                    <button class="btn-icon delete-spool-btn" data-id="${spool.id}" title="Rimuovi Bobina">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </td>
        `;

        tr.querySelector('.delete-spool-btn').addEventListener('click', () => {
            deleteSpool(spool.id, `${spool.brand} - ${spool.material}`);
        });

        spoolsTbody.appendChild(tr);
    });
}

async function deleteSpool(id, name) {
    const confirmMsg = settings.language === 'en'
        ? `Are you sure you want to remove "${name}" from inventory?`
        : `Sei sicuro di voler rimuovere "${name}" dal magazzino?`;
    if (confirm(confirmMsg)) {
        try {
            await window.pywebview.api.delete_spool(id);
            spools = spools.filter(s => s.id !== id);
            populateSpoolDropdown();
            renderSpools();
            
            // Reset selected spool in calculator if it was deleted
            if (selectSpool.value === id) {
                selectSpool.value = 'default';
                customSpoolFieldsWrapper.style.display = 'none';
                calculateCurrentPrint();
            }
            showToast("toast-spool-removed");
        } catch (err) {
            console.error("Failed to delete spool", err);
            showToast("toast-spool-remove-error");
        }
    }
}

// -------------------------------------------------------------
// HISTORY & DASHBOARD STATS LOGIC
// -------------------------------------------------------------
function setupHistoryEvents() {
    searchHistory.addEventListener('input', renderHistory);
    sortHistory.addEventListener('change', renderHistory);
    
    exportDataBtn.addEventListener('click', async () => {
        if (history.length === 0 && spools.length === 0 && sales.length === 0) {
            showToast("toast-no-export-data");
            return;
        }

        try {
            const data = {
                history: history,
                spools: spools,
                settings: settings,
                sales: sales,
                printers: printers,
                exportedAt: new Date().toISOString()
            };
            const result = await window.pywebview.api.export_database(data);
            if (result && result.success) {
                showToast("toast-export-success");
            } else if (result && result.cancelled) {
                // Cancelled by user
            } else {
                const errPrefix = settings.language === 'en' ? "Error during export: " : "Errore durante l'esportazione: ";
                showToast(errPrefix + (result ? result.error : ""));
            }
        } catch (e) {
            console.error("Export error", e);
            showToast("toast-export-fail");
        }
    });

    importDataBtn.addEventListener('click', async () => {
        const confirmMsg = settings.language === 'en'
            ? "Warning: importing a backup file will overwrite all current data (history, spools, sales, and settings). Do you want to proceed?"
            : "Attenzione: l'importazione di un file di backup sovrascriverà tutti i dati correnti (storico, bobine, vendite e impostazioni). Vuoi procedere?";
        const confirmImport = confirm(confirmMsg);
        if (!confirmImport) return;

        try {
            const result = await window.pywebview.api.import_database();
            if (result && result.success) {
                showToast("toast-import-success");
                await initializeAppState();
            } else if (result && result.cancelled) {
                // Cancelled by user
            } else {
                const errPrefix = settings.language === 'en' ? "Error during import: " : "Errore durante l'importazione: ";
                showToast(errPrefix + (result ? result.error : ""));
            }
        } catch (e) {
            console.error("Import error", e);
            showToast("toast-import-fail");
        }
    });
}

function updateDashboardStats() {
    let totalHours = 0;
    let totalCost = 0;
    let totalRevenue = 0;
    let totalWear = 0;

    history.forEach(item => {
        totalHours += item.timeTotalHours;
        totalCost += item.costs.totalProduction;
        totalRevenue += item.retailPrice;
        totalWear += item.costs.hardware;
    });

    const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    const wholeHours = Math.floor(totalHours);
    const wholeMins = Math.round((totalHours - wholeHours) * 60);
    statTotalTime.textContent = `${wholeHours}h ${wholeMins}m`;

    statTotalCost.textContent = fmt(totalCost);
    statTotalRevenue.textContent = fmt(totalRevenue);
    statTotalWear.textContent = fmt(totalWear);

    const printerCost = settings.printerCost || 500;
    const wearPercentVal = (totalWear / printerCost) * 100;
    statWearPercent.textContent = `${wearPercentVal.toFixed(2)}% del costo hardware`;
}

function renderHistory() {
    const query = searchHistory.value.toLowerCase().trim();
    const sortVal = sortHistory.value;

    // Filter
    let filteredList = history.filter(item => {
        return item.name.toLowerCase().includes(query);
    });

    // Sort
    filteredList.sort((a, b) => {
        if (sortVal === 'date-desc') return new Date(b.date) - new Date(a.date);
        if (sortVal === 'date-asc') return new Date(a.date) - new Date(b.date);
        if (sortVal === 'cost-desc') return b.costs.totalProduction - a.costs.totalProduction;
        if (sortVal === 'cost-asc') return a.costs.totalProduction - b.costs.totalProduction;
        if (sortVal === 'name-asc') return a.name.localeCompare(b.name);
        return 0;
    });

    // Clear Table Body
    historyTbody.innerHTML = '';

    if (filteredList.length === 0) {
        historyTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="9">
                    <div class="empty-state-content">
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                        <p>${query ? 'Nessun progetto corrisponde alla ricerca.' : 'Nessun progetto salvato nello storico.'}</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    filteredList.forEach(item => {
        const tr = document.createElement('tr');
        
        // Date formatting
        const dateObj = new Date(item.date);
        const formattedDate = dateObj.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + 
                              dateObj.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });

        const timeStr = `${item.timeHours}h ${item.timeMins}m`;

        // Image thumbnail column
        let imageCell = '';
        if (item.image) {
            imageCell = `<div class="project-img-cell" style="background-image: url('${item.image}')"></div>`;
        } else {
            imageCell = `
                <div class="project-img-cell">
                    <div class="project-img-fallback">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                    </div>
                </div>
            `;
        }

        // Project Link next to name
        let nameWithLink = escapeHTML(item.name);
        if (item.link) {
            nameWithLink += `
                <a href="${item.link}" target="_blank" class="project-link-btn" style="margin-left: 8px; vertical-align: middle;" title="Apri Link Progetto">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                </a>
            `;
        }

        tr.innerHTML = `
            <td>${imageCell}</td>
            <td style="color: var(--text-muted); font-size: 0.85rem;">${formattedDate}</td>
            <td style="font-weight: 600;">${nameWithLink}</td>
            <td>${item.weight}g</td>
            <td>${timeStr}</td>
            <td style="color: var(--color-hardware); font-weight: 500;">${fmt(item.costs.totalProduction)}</td>
            <td style="color: var(--color-energy); font-weight: 600;">${fmt(item.retailPrice)}</td>
            <td style="font-size: 0.85rem; color: var(--accent); font-weight: 700;">${item.markupFactor.toFixed(1)}x</td>
            <td>
                <div class="actions-cell">
                    <button class="btn-icon edit-btn" data-id="${item.id}" title="Modifica Progetto">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="btn-icon delete-btn" data-id="${item.id}" title="Elimina Stampa">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </td>
        `;

        tr.querySelector('.edit-btn').addEventListener('click', () => {
            startEditProject(item);
        });

        tr.querySelector('.delete-btn').addEventListener('click', () => {
            deletePrint(item.id, item.name);
        });

        historyTbody.appendChild(tr);
    });
}

async function deletePrint(id, name) {
    const confirmMsg = settings.language === 'en'
        ? `Are you sure you want to delete "${name}" from history? This action cannot be undone.`
        : `Sei sicuro di voler eliminare "${name}" dallo storico? Questa azione non può essere annullata.`;
    if (confirm(confirmMsg)) {
        try {
            await window.pywebview.api.delete_project(id);
            history = history.filter(item => item.id !== id);
            updateDashboardStats();
            renderHistory();
            
            // Reload spools database to get updated spool weights
            await loadSpools();
            renderSpools();
            
            showToast("toast-project-removed");
        } catch (err) {
            console.error("Failed to delete project", err);
            showToast("toast-project-remove-error");
        }
    }
}

// Utility to escape HTML and prevent injection issues
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// -------------------------------------------------------------
// SALES / WAREHOUSE LOGIC
// -------------------------------------------------------------

async function loadSales() {
    try {
        sales = await window.pywebview.api.get_sales();
    } catch (e) {
        console.error("Failed to load sales", e);
        sales = [];
    }
}

function setupSalesEvents() {
    let activeSuggestionIndex = -1;
    let currentSuggestions = [];

    function selectSuggestion(project) {
        saleProjectSearch.value = project.name;
        saleProjectId.value = project.id;
        autocompleteSuggestions.style.display = 'none';
        
        const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        salePreviewCost.textContent = fmt(project.costs.totalProduction);
        salePreviewSuggested.textContent = fmt(project.retailPrice);
        salePriceInput.value = project.retailPrice.toFixed(2);
        salePreviewInfo.style.display = 'flex';
    }

    function updateSuggestions() {
        const query = saleProjectSearch.value.trim().toLowerCase();
        autocompleteSuggestions.innerHTML = '';
        activeSuggestionIndex = -1;

        if (!query) {
            autocompleteSuggestions.style.display = 'none';
            currentSuggestions = [];
            return;
        }

        currentSuggestions = history.filter(project => 
            project.name.toLowerCase().includes(query)
        );

        if (currentSuggestions.length === 0) {
            autocompleteSuggestions.innerHTML = '<div class="no-suggestions">Nessun progetto trovato</div>';
            autocompleteSuggestions.style.display = 'block';
            return;
        }

        currentSuggestions.forEach((project, idx) => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.setAttribute('data-id', project.id);
            
            const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            div.innerHTML = `
                <span class="suggestion-name">${escapeHTML(project.name)}</span>
                <span class="suggestion-meta">Produzione: ${fmt(project.costs.totalProduction)} | Suggerito: ${fmt(project.retailPrice)}</span>
            `;

            div.addEventListener('click', () => {
                selectSuggestion(project);
            });

            autocompleteSuggestions.appendChild(div);
        });

        autocompleteSuggestions.style.display = 'block';
    }

    function highlightSuggestion(items) {
        items.forEach((item, idx) => {
            if (idx === activeSuggestionIndex) {
                item.classList.add('active');
                item.scrollIntoView({ block: 'nearest' });
            } else {
                item.classList.remove('active');
            }
        });
    }

    // Input events
    saleProjectSearch.addEventListener('input', () => {
        if (!saleProjectSearch.value.trim()) {
            saleProjectId.value = '';
            salePreviewInfo.style.display = 'none';
            salePriceInput.value = '';
        }
        updateSuggestions();
    });

    saleProjectSearch.addEventListener('focus', () => {
        if (saleProjectSearch.value.trim()) {
            updateSuggestions();
        }
    });

    // Keyboard navigation
    saleProjectSearch.addEventListener('keydown', (e) => {
        const items = autocompleteSuggestions.querySelectorAll('.suggestion-item');
        if (!items.length) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeSuggestionIndex = (activeSuggestionIndex + 1) % items.length;
            highlightSuggestion(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeSuggestionIndex = (activeSuggestionIndex - 1 + items.length) % items.length;
            highlightSuggestion(items);
        } else if (e.key === 'Enter') {
            if (activeSuggestionIndex >= 0 && activeSuggestionIndex < currentSuggestions.length) {
                e.preventDefault();
                selectSuggestion(currentSuggestions[activeSuggestionIndex]);
            }
        } else if (e.key === 'Escape') {
            autocompleteSuggestions.style.display = 'none';
        }
    });

    // Close suggestions on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#sale-project-autocomplete-container')) {
            autocompleteSuggestions.style.display = 'none';
        }
    });

    // Form submission
    saleForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const projectId = saleProjectId.value;
        const typedName = saleProjectSearch.value.trim();
        
        let project = history.find(p => p.id === projectId);
        
        // Fallback: search for unique exact name match if ID is missing
        if (!project && typedName) {
            const matches = history.filter(p => p.name.toLowerCase() === typedName.toLowerCase());
            if (matches.length === 1) {
                project = matches[0];
            }
        }

        if (!project) {
            showToast("Seleziona un progetto valido dall'elenco dei suggerimenti!");
            return;
        }

        const newSale = {
            id: 'sale_' + Date.now(),
            projectId: project.id,
            date: new Date().toISOString(),
            name: project.name,
            image: project.image || null,
            productionCost: project.costs.totalProduction,
            suggestedPrice: project.retailPrice,
            sellingPrice: parseFloat(salePriceInput.value) || 0,
            quantity: parseInt(saleQuantityInput.value) || 1
        };

        try {
            await window.pywebview.api.add_sale(newSale);
            sales.push(newSale);

            // Reset form
            saleProjectSearch.value = '';
            saleProjectId.value = '';
            saleQuantityInput.value = '1';
            salePriceInput.value = '';
            salePreviewInfo.style.display = 'none';

            renderSales();
            renderSalesDashboard();
            showToast("Vendita registrata con successo!");
        } catch (err) {
            console.error("Failed to add sale", err);
            showToast("Errore durante la registrazione della vendita!");
        }
    });

    if (exportSalesCsvBtn) {
        exportSalesCsvBtn.addEventListener('click', async () => {
            if (sales.length === 0) {
                showToast("Nessuna vendita registrata da esportare!");
                return;
            }
            try {
                const result = await window.pywebview.api.export_sales_csv();
                if (result && result.success) {
                    showToast("Report vendite CSV esportato con successo!");
                } else if (result && result.cancelled) {
                    // Cancelled
                } else {
                    showToast("Errore durante l'esportazione CSV: " + (result ? result.error : "Errore sconosciuto"));
                }
            } catch (e) {
                console.error("CSV Export error", e);
                showToast("Errore durante l'esportazione del report CSV.");
            }
        });
    }
}

function populateSaleProjectDropdown() {
    const projectId = saleProjectId.value;
    if (projectId) {
        // If the project doesn't exist in history anymore (e.g. deleted), clear selections
        const exists = history.some(p => p.id === projectId);
        if (!exists) {
            saleProjectSearch.value = '';
            saleProjectId.value = '';
            salePreviewInfo.style.display = 'none';
            salePriceInput.value = '';
        }
    }
}

function renderSales() {
    salesTbody.innerHTML = '';

    if (sales.length === 0) {
        salesTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="7">
                    <div class="empty-state-content">
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                        <p>Nessuna vendita registrata.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // Sort by date descending
    const sortedSales = [...sales].sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedSales.forEach(sale => {
        const tr = document.createElement('tr');
        const profitUnit = sale.sellingPrice - sale.productionCost;
        const profitTotal = profitUnit * sale.quantity;
        
        let profitClass = 'profit-zero';
        if (profitTotal > 0.01) profitClass = 'profit-positive';
        else if (profitTotal < -0.01) profitClass = 'profit-negative';

        // Image thumbnail
        let imageCell = '';
        if (sale.image) {
            imageCell = `<div class="project-img-cell" style="background-image: url('${sale.image}')"></div>`;
        } else {
            imageCell = `
                <div class="project-img-cell">
                    <div class="project-img-fallback">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                    </div>
                </div>
            `;
        }

        tr.innerHTML = `
            <td>${imageCell}</td>
            <td style="font-weight: 600;">${escapeHTML(sale.name)}</td>
            <td style="color: var(--color-hardware); font-weight: 500;">${fmt(sale.productionCost)}</td>
            <td>
                <input type="number" class="editable-price" value="${sale.sellingPrice.toFixed(2)}" 
                       min="0" step="0.01" data-sale-id="${sale.id}" title="Modifica prezzo di vendita">
            </td>
            <td style="text-align: center; font-weight: 600;">${sale.quantity}</td>
            <td class="${profitClass}">${fmt(profitTotal)}</td>
            <td>
                <div class="actions-cell">
                    <button class="btn-icon delete-sale-btn" data-id="${sale.id}" title="Elimina Vendita">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </td>
        `;

        // Editable price change handler
        const priceInput = tr.querySelector('.editable-price');
        priceInput.addEventListener('change', () => {
            const newPrice = parseFloat(priceInput.value) || 0;
            updateSalePrice(sale.id, newPrice);
        });

        // Delete button handler
        tr.querySelector('.delete-sale-btn').addEventListener('click', () => {
            deleteSale(sale.id, sale.name);
        });

        salesTbody.appendChild(tr);
    });
}

function renderSalesDashboard() {
    const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    let totalExpenses = 0;
    let totalRevenue = 0;
    let totalQty = 0;

    sales.forEach(sale => {
        totalExpenses += sale.productionCost * sale.quantity;
        totalRevenue += sale.sellingPrice * sale.quantity;
        totalQty += sale.quantity;
    });

    const netProfit = totalRevenue - totalExpenses;
    const marginPct = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100) : 0;

    // Update numeric summary
    salesTotalExpenses.textContent = fmt(totalExpenses);
    salesTotalRevenue.textContent = fmt(totalRevenue);
    salesTotalQty.textContent = totalQty.toString();
    salesNetProfit.textContent = fmt(netProfit);
    salesMarginPct.textContent = marginPct.toFixed(1) + '%';

    // Update profit styling
    if (netProfit > 0.01) {
        salesNetProfit.className = 'sales-summary-value profit-positive';
    } else if (netProfit < -0.01) {
        salesNetProfit.className = 'sales-summary-value profit-negative';
    } else {
        salesNetProfit.className = 'sales-summary-value accent';
    }

    // Update pie chart
    updateSalesPieChart(totalExpenses, totalRevenue);

    // Update mood face
    updateMoodFace(netProfit, totalExpenses);

    // Update chart center text
    salesChartProfit.textContent = fmt(netProfit);

    // Update monthly trend chart
    renderMonthlySalesChart();
}

function updateSalesPieChart(expenses, revenue) {
    const total = expenses + revenue;
    if (total === 0) {
        salesSegExpenses.setAttribute('stroke-dasharray', '0, 100');
        salesSegRevenue.setAttribute('stroke-dasharray', '0, 100');
        return;
    }

    const pExpenses = (expenses / total) * 100;
    const pRevenue = (revenue / total) * 100;

    salesSegExpenses.setAttribute('stroke-dasharray', `${pExpenses.toFixed(2)}, 100`);
    salesSegExpenses.setAttribute('stroke-dashoffset', '0');

    salesSegRevenue.setAttribute('stroke-dasharray', `${pRevenue.toFixed(2)}, 100`);
    salesSegRevenue.setAttribute('stroke-dashoffset', `-${pExpenses.toFixed(2)}`);
}

function updateMoodFace(netProfit, totalExpenses) {
    // Remove previous states
    moodFaceWrapper.classList.remove('mood-happy', 'mood-neutral', 'mood-sad');

    if (sales.length === 0) {
        // Default / no data
        moodMouth.setAttribute('d', 'M 38 75 L 82 75');
        moodLabel.textContent = 'Nessun dato';
        return;
    }

    if (netProfit > 0.01) {
        // Happy 😊
        moodFaceWrapper.classList.add('mood-happy');
        moodMouth.setAttribute('d', 'M 38 70 Q 60 92 82 70');
        moodLabel.textContent = 'In Profitto! 🎉';
    } else if (netProfit < -0.01) {
        // Sad 😢
        moodFaceWrapper.classList.add('mood-sad');
        moodMouth.setAttribute('d', 'M 38 82 Q 60 62 82 82');
        moodLabel.textContent = 'In Perdita 📉';
    } else {
        // Neutral 😐
        moodFaceWrapper.classList.add('mood-neutral');
        moodMouth.setAttribute('d', 'M 38 76 L 82 76');
        moodLabel.textContent = 'In Pareggio ⚖️';
    }
}

async function updateSalePrice(saleId, newPrice) {
    try {
        await window.pywebview.api.update_sale_price(saleId, newPrice);
        const sale = sales.find(s => s.id === saleId);
        if (sale) {
            sale.sellingPrice = newPrice;
        }
        renderSales();
        renderSalesDashboard();
    } catch (err) {
        console.error("Failed to update sale price", err);
        showToast("Errore durante l'aggiornamento del prezzo!");
    }
}

async function deleteSale(id, name) {
    const confirmMsg = settings.language === 'en'
        ? `Are you sure you want to delete the sale of "${name}"?`
        : `Sei sicuro di voler eliminare la vendita di "${name}"?`;
    if (confirm(confirmMsg)) {
        try {
            await window.pywebview.api.delete_sale(id);
            sales = sales.filter(s => s.id !== id);
            renderSales();
            renderSalesDashboard();
            showToast("toast-sale-removed");
        } catch (err) {
            console.error("Failed to delete sale", err);
            showToast("toast-sale-remove-error");
        }
    }
}

// -------------------------------------------------------------
// MONTHLY TREND CHART RENDERING
// -------------------------------------------------------------
function renderMonthlySalesChart() {
    const container = document.getElementById('monthly-sales-chart-wrapper');
    if (!container) return;

    if (sales.length === 0) {
        container.innerHTML = `
            <div class="empty-state-content" style="padding: 20px; text-align: center;">
                <p style="color: var(--text-muted);">Nessuna vendita registrata per l'andamento.</p>
            </div>
        `;
        return;
    }

    // Group sales by month (Format: YYYY-MM)
    const grouped = {};
    sales.forEach(sale => {
        const date = new Date(sale.date);
        const year = date.getFullYear();
        const monthNum = String(date.getMonth() + 1).padStart(2, '0');
        const key = `${year}-${monthNum}`;

        if (!grouped[key]) {
            grouped[key] = {
                label: date.toLocaleDateString('it-IT', { month: 'short', year: 'numeric' }),
                expenses: 0,
                revenues: 0
            };
        }
        grouped[key].expenses += sale.productionCost * sale.quantity;
        grouped[key].revenues += sale.sellingPrice * sale.quantity;
    });

    // Sort months chronologically
    const sortedKeys = Object.keys(grouped).sort();
    
    // Limit to last 6 months for clear visualization
    const displayKeys = sortedKeys.slice(-6);
    const monthsData = displayKeys.map(key => grouped[key]);

    if (monthsData.length === 0) {
        container.innerHTML = `
            <div class="empty-state-content" style="padding: 20px; text-align: center;">
                <p style="color: var(--text-muted);">Nessun dato mensile disponibile.</p>
            </div>
        `;
        return;
    }

    // Determine max value for Y scaling
    let maxVal = 0;
    monthsData.forEach(m => {
        if (m.expenses > maxVal) maxVal = m.expenses;
        if (m.revenues > maxVal) maxVal = m.revenues;
    });
    // Add 10% headroom, ensure it's at least 10
    maxVal = maxVal > 0 ? maxVal * 1.1 : 100;

    // SVG parameters
    const svgWidth = 600;
    const svgHeight = 200;
    const paddingLeft = 50;
    const paddingRight = 20;
    const paddingTop = 20;
    const paddingBottom = 30;

    const chartWidth = svgWidth - paddingLeft - paddingRight;
    const chartHeight = svgHeight - paddingTop - paddingBottom;
    const yBaseline = svgHeight - paddingBottom;

    // Draw horizontal grid lines
    const gridLines = [];
    const steps = 4; // 0%, 25%, 50%, 75%, 100%
    for (let i = 0; i <= steps; i++) {
        const pct = i / steps;
        const yVal = yBaseline - pct * chartHeight;
        const gridVal = pct * maxVal;
        
        gridLines.push(`
            <line x1="${paddingLeft}" y1="${yVal}" x2="${svgWidth - paddingRight}" y2="${yVal}" class="chart-grid-line" />
            <text x="${paddingLeft - 10}" y="${yVal + 3}" class="chart-label-text" style="text-anchor: end;">€ ${Math.round(gridVal)}</text>
        `);
    }

    // Draw bars for each month
    const bars = [];
    const labels = [];
    const numMonths = monthsData.length;
    const bandWidth = chartWidth / numMonths;
    const barWidth = Math.max(12, bandWidth * 0.25);
    const innerGap = 4; // Gap between expenses & revenue bars

    monthsData.forEach((m, idx) => {
        const xCenter = paddingLeft + idx * bandWidth + bandWidth / 2;
        
        const hExpenses = (m.expenses / maxVal) * chartHeight;
        const yExpenses = yBaseline - hExpenses;
        const xExpenses = xCenter - barWidth - innerGap / 2;

        const hRevenues = (m.revenues / maxVal) * chartHeight;
        const yRevenues = yBaseline - hRevenues;
        const xRevenues = xCenter + innerGap / 2;

        // Tooltips or value text
        const expValText = m.expenses > 0 ? `
            <text x="${xExpenses + barWidth / 2}" y="${yExpenses - 4}" class="chart-value-text">€${Math.round(m.expenses)}</text>
        ` : '';

        const revValText = m.revenues > 0 ? `
            <text x="${xRevenues + barWidth / 2}" y="${yRevenues - 4}" class="chart-value-text">€${Math.round(m.revenues)}</text>
        ` : '';

        bars.push(`
            <!-- Expenses Bar (Red) -->
            <rect x="${xExpenses}" y="${yExpenses}" width="${barWidth}" height="${Math.max(2, hExpenses)}" class="chart-bar-expenses">
                <title>Spese: € ${m.expenses.toFixed(2)}</title>
            </rect>
            ${expValText}

            <!-- Revenues Bar (Green) -->
            <rect x="${xRevenues}" y="${yRevenues}" width="${barWidth}" height="${Math.max(2, hRevenues)}" class="chart-bar-revenue">
                <title>Ricavi: € ${m.revenues.toFixed(2)}</title>
            </rect>
            ${revValText}
        `);

        labels.push(`
            <text x="${xCenter}" y="${svgHeight - 10}" class="chart-label-text">${m.label}</text>
        `);
    });

    container.innerHTML = `
        <svg viewBox="0 0 ${svgWidth} ${svgHeight}" class="bar-chart-svg">
            <!-- Grid Lines -->
            ${gridLines.join('\n')}
            
            <!-- Axis Baseline -->
            <line x1="${paddingLeft}" y1="${yBaseline}" x2="${svgWidth - paddingRight}" y2="${yBaseline}" class="chart-axis-line" />
            
            <!-- Bars -->
            ${bars.join('\n')}
            
            <!-- Labels -->
            ${labels.join('\n')}
        </svg>
    `;
}
