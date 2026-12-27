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
let currentSalesMonthFilter = 'all';
let printers = [];
let prints = [];
let activeSpoolsStockFilter = 'all';
let activePrintsStockFilter = 'all';
let currentProjectImageData = null;
let editingProjectId = null;
let editingPrintId = null;
let overrideRetailPrice = null;

// -------------------------------------------------------------
// TRANSLATIONS DICTIONARY (IT/EN)
// -------------------------------------------------------------
const translations = {
    it: {
        // Sidebar
        "nav-calculator": "Pagina Iniziale",
        "nav-history": "Storico & Statistiche",
        "nav-spools": "Magazzino Bobine",
        "nav-prints": "Magazzino Stampe",
        "nav-sales": "Vendita",
        "nav-preferences": "Preferenze",
        "nav-settings": "Impostazioni",
        "nav-privacy": "Privacy & Sicurezza",
        "subnav-preferences": "Preferenze Costi",
        "subnav-system": "Sistema & Backup",
        "subnav-privacy": "Privacy & Sicurezza",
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
        "sales-filter-all": "Tutte",
        "sales-filter-this-month": "Questo Mese",
        "sales-filter-prev-month": "Mese Scorso",
        "sales-filter-all-option": "Tutti i periodi",
        "sales-period-all": "Tutto lo storico",
        "sales-empty-filtered": "Nessuna vendita registrata nel periodo selezionato.",
        "sales-btn-show-all": "Mostra Tutte le Vendite",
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
        "toast-sale-remove-error": "Errore durante l'eliminazione della vendita!",

        // Prints tab
        "prints-title": "Magazzino Stampe",
        "prints-subtitle": "Gestisci le stampe pronte in magazzino, monitora le quantità per colore.",
        "prints-add-title": "Aggiungi Nuova Stampa",
        "prints-select-project-label": "Seleziona Progetto o inserisci Nome",
        "prints-project-search-placeholder": "Cerca progetto o inserisci nome...",
        "prints-color-label": "Colore",
        "prints-quantity-label": "Quantità",
        "prints-btn-save": "Aggiungi a Magazzino",
        "prints-list-title": "Stampe in Inventario",
        "prints-th-photo": "Foto",
        "prints-th-name": "Progetto / Nome",
        "prints-th-color": "Colore",
        "prints-th-quantity": "Quantità",
        "prints-th-value": "Valore Unitario",
        "prints-th-actions": "Azioni",
        "prints-empty": "Nessuna stampa registrata nel magazzino. Aggiungine una a sinistra.",
        "toast-print-added": "Stampa aggiunta al magazzino!",
        "toast-print-error": "Errore durante il salvataggio della stampa!",
        "toast-print-removed": "Stampa rimossa dal magazzino!",
        "toast-print-remove-error": "Errore durante la rimozione della stampa!",
        "prints-stat-total-qty": "Articoli in Magazzino",
        "prints-stat-total-cost": "Valore Produzione",
        "prints-stat-total-value": "Valore di Vendita"
    },
    en: {
        // Sidebar
        "nav-calculator": "Home Page",
        "nav-history": "History & Stats",
        "nav-spools": "Spools Inventory",
        "nav-prints": "Prints Inventory",
        "nav-sales": "Sales Ledger",
        "nav-preferences": "Preferences",
        "nav-settings": "Settings",
        "nav-privacy": "Privacy & Security",
        "subnav-preferences": "Cost Preferences",
        "subnav-system": "System & Backup",
        "subnav-privacy": "Privacy & Security",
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
        "sales-filter-all": "All",
        "sales-filter-this-month": "This Month",
        "sales-filter-prev-month": "Last Month",
        "sales-filter-all-option": "All periods",
        "sales-period-all": "All time",
        "sales-empty-filtered": "No sales registered in the selected period.",
        "sales-btn-show-all": "Show All Sales",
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
        "toast-sale-remove-error": "Error deleting the sale!",

        // Prints tab
        "prints-title": "Prints Inventory",
        "prints-subtitle": "Manage printed items in stock, track quantities by color.",
        "prints-add-title": "Add New Print",
        "prints-select-project-label": "Select Project or enter Name",
        "prints-project-search-placeholder": "Search project or enter name...",
        "prints-color-label": "Color",
        "prints-quantity-label": "Quantity",
        "prints-btn-save": "Add to Stock",
        "prints-list-title": "Prints in Inventory",
        "prints-th-photo": "Photo",
        "prints-th-name": "Project / Name",
        "prints-th-color": "Color",
        "prints-th-quantity": "Quantity",
        "prints-th-value": "Unit Value",
        "prints-th-actions": "Actions",
        "prints-empty": "No prints registered in stock. Add one on the left.",
        "toast-print-added": "Print added to stock!",
        "toast-print-error": "Error saving the print!",
        "toast-print-removed": "Print removed from stock!",
        "toast-print-remove-error": "Error removing the print!",
        "prints-stat-total-qty": "Items in Stock",
        "prints-stat-total-cost": "Production Value",
        "prints-stat-total-value": "Retail Value"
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
const spoolColorInput = document.getElementById('spool-color');
const spoolQuantityInput = document.getElementById('spool-quantity');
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

// Prints DOM Elements
const printForm = document.getElementById('print-form');
const printProjectSearch = document.getElementById('print-project-search');
const printProjectId = document.getElementById('print-project-id');
const printAutocompleteSuggestions = document.getElementById('print-autocomplete-suggestions');
const printColorInput = document.getElementById('print-color');
const printQuantityInput = document.getElementById('print-quantity');
const printsTbody = document.getElementById('prints-tbody');
const searchPrints = document.getElementById('search-prints');
const statPrintsTotalQty = document.getElementById('stat-prints-total-qty');
const statPrintsTotalCost = document.getElementById('stat-prints-total-cost');
const statPrintsTotalValue = document.getElementById('stat-prints-total-value');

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
    setupPrintsEvents();
    setupWelcomeEvents();
    setupSubTabNavigation();
    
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
                const list = saved ? JSON.parse(saved) : [];
                return list.map(s => ({
                    ...s,
                    color: s.color || '',
                    quantity: s.quantity !== undefined ? s.quantity : 1
                }));
            },
            add_spool: async (spool) => {
                const saved = localStorage.getItem('3d_cost_spools');
                let list = saved ? JSON.parse(saved) : [];
                list = list.filter(s => s.id !== spool.id);
                list.push(spool);
                localStorage.setItem('3d_cost_spools', JSON.stringify(list));
                return true;
            },
            update_spool_quantity: async (id, qty) => {
                const saved = localStorage.getItem('3d_cost_spools');
                if (saved) {
                    let list = JSON.parse(saved);
                    const spool = list.find(s => s.id === id);
                    if (spool) spool.quantity = qty;
                    localStorage.setItem('3d_cost_spools', JSON.stringify(list));
                }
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
            get_prints: async () => {
                const saved = localStorage.getItem('3d_cost_prints');
                return saved ? JSON.parse(saved) : [];
            },
            add_print: async (print_item) => {
                const saved = localStorage.getItem('3d_cost_prints');
                let list = saved ? JSON.parse(saved) : [];
                list = list.filter(p => p.id !== print_item.id);
                list.push(print_item);
                localStorage.setItem('3d_cost_prints', JSON.stringify(list));
                return true;
            },
            update_print_quantity: async (id, qty) => {
                const saved = localStorage.getItem('3d_cost_prints');
                if (saved) {
                    let list = JSON.parse(saved);
                    const item = list.find(p => p.id === id);
                    if (item) item.quantity = qty;
                    localStorage.setItem('3d_cost_prints', JSON.stringify(list));
                }
                return true;
            },
            delete_print: async (id) => {
                const saved = localStorage.getItem('3d_cost_prints');
                if (saved) {
                    let list = JSON.parse(saved);
                    list = list.filter(p => p.id !== id);
                    localStorage.setItem('3d_cost_prints', JSON.stringify(list));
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
                    if (data.prints) localStorage.setItem('3d_cost_prints', JSON.stringify(data.prints));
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
                localStorage.removeItem('3d_cost_prints');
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
            export_sales_csv: async (monthFilter = 'all') => {
                const dataStr = "data:text/csv;charset=utf-8,ID;Nome;Costo\n";
                const downloadAnchor = document.createElement('a');
                downloadAnchor.setAttribute("href", dataStr);
                const suffix = monthFilter && monthFilter !== 'all' ? `_${monthFilter}` : '';
                downloadAnchor.setAttribute("download", `sales_mock${suffix}.csv`);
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
    await loadPrints();
    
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
    renderSalesMonthFilterOptions();
    renderSales();
    renderSalesDashboard();
    renderPrints();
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

function setupSubTabNavigation() {
    const subTabBtns = document.querySelectorAll('.sub-tab-btn');
    const subTabContents = document.querySelectorAll('.subtab-content');

    subTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetSubTab = btn.getAttribute('data-subtab');
            
            subTabBtns.forEach(b => {
                if (b.getAttribute('data-subtab') === targetSubTab) {
                    b.classList.add('active');
                } else {
                    b.classList.remove('active');
                }
            });

            subTabContents.forEach(content => {
                if (content.id === `subtab-${targetSubTab}`) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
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
        renderSalesMonthFilterOptions();
        renderSales();
        renderSalesDashboard();
    } else if (tabId === 'prints') {
        loadPrints().then(() => renderPrints());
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
    renderSalesMonthFilterOptions();
    renderSales();
    renderSalesDashboard();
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
        
        // Self-migration for old spools
        for (let s of spools) {
            let updated = false;
            
            // If color is not defined, try to extract it from material
            if (!s.color) {
                const parts = s.material.trim().split(/\s+/);
                if (parts.length > 1) {
                    s.color = parts.slice(1).join(' ');
                    s.material = parts[0];
                } else {
                    s.color = 'Standard';
                }
                updated = true;
            }
            
            // Ensure quantity is defined
            if (s.quantity === undefined || s.quantity === null) {
                s.quantity = 1;
                updated = true;
            }
            
            if (updated) {
                try {
                    await window.pywebview.api.add_spool(s);
                } catch(err) {
                    console.error("Failed to save migrated spool", err);
                }
            }
        }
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
        const colorStr = spool.color ? ` (${spool.color})` : '';
        const qtyStr = spool.quantity > 1 ? ` x${spool.quantity}` : '';
        option.textContent = `${spool.brand} - ${spool.material}${colorStr}${qtyStr} (€${parseFloat(spool.cost).toFixed(2)} / ${spool.weight}g)`;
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
    const filterSpoolsAll = document.getElementById('filter-spools-all');
    const filterSpoolsAvailable = document.getElementById('filter-spools-available');
    const filterSpoolsDepleted = document.getElementById('filter-spools-depleted');

    const updateSpoolFiltersUI = () => {
        [filterSpoolsAll, filterSpoolsAvailable, filterSpoolsDepleted].forEach(btn => {
            if (btn) btn.classList.remove('active');
        });
        if (activeSpoolsStockFilter === 'all' && filterSpoolsAll) filterSpoolsAll.classList.add('active');
        if (activeSpoolsStockFilter === 'available' && filterSpoolsAvailable) filterSpoolsAvailable.classList.add('active');
        if (activeSpoolsStockFilter === 'depleted' && filterSpoolsDepleted) filterSpoolsDepleted.classList.add('active');
    };

    if (filterSpoolsAll) {
        filterSpoolsAll.addEventListener('click', () => {
            activeSpoolsStockFilter = 'all';
            updateSpoolFiltersUI();
            renderSpools();
        });
    }
    if (filterSpoolsAvailable) {
        filterSpoolsAvailable.addEventListener('click', () => {
            activeSpoolsStockFilter = 'available';
            updateSpoolFiltersUI();
            renderSpools();
        });
    }
    if (filterSpoolsDepleted) {
        filterSpoolsDepleted.addEventListener('click', () => {
            activeSpoolsStockFilter = 'depleted';
            updateSpoolFiltersUI();
            renderSpools();
        });
    }

    spoolForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const newSpool = {
            id: 'spool_' + Date.now(),
            brand: spoolBrandInput.value.trim(),
            material: spoolMaterialInput.value.trim(),
            color: spoolColorInput ? spoolColorInput.value.trim() : 'Standard',
            quantity: spoolQuantityInput ? (parseInt(spoolQuantityInput.value) || 1) : 1,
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
            if (spoolColorInput) spoolColorInput.value = '';
            if (spoolQuantityInput) spoolQuantityInput.value = '1';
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

let activeColorFilter = 'Tutti';

function getSpoolColor(spool) {
    return (spool.color || '').trim();
}

function renderColorFilters() {
    const filterContainer = document.getElementById('spools-filter-container');
    if (!filterContainer) return;
    
    filterContainer.innerHTML = '';
    
    // Get unique colors and counts
    const colorCounts = {};
    let totalCount = 0;
    
    spools.forEach(spool => {
        const color = getSpoolColor(spool) || 'Standard';
        const qty = spool.quantity !== undefined ? spool.quantity : 1;
        colorCounts[color] = (colorCounts[color] || 0) + qty;
        totalCount += qty;
    });
    
    // Create 'Tutti' button
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `color-filter-btn ${activeColorFilter === 'Tutti' ? 'active' : ''}`;
    allBtn.innerHTML = `Tutti <span class="color-filter-count">${totalCount}</span>`;
    allBtn.addEventListener('click', () => {
        activeColorFilter = 'Tutti';
        renderSpools();
    });
    filterContainer.appendChild(allBtn);
    
    // Sort unique colors alphabetically
    const sortedColors = Object.keys(colorCounts).sort((a, b) => a.localeCompare(b));
    
    sortedColors.forEach(color => {
        const count = colorCounts[color];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `color-filter-btn ${activeColorFilter === color ? 'active' : ''}`;
        btn.innerHTML = `${escapeHTML(color)} <span class="color-filter-count">${count}</span>`;
        btn.addEventListener('click', () => {
            activeColorFilter = color;
            renderSpools();
        });
        filterContainer.appendChild(btn);
    });
}

function renderSpools() {
    renderColorFilters();
    
    spoolsTbody.innerHTML = '';

    if (spools.length === 0) {
        spoolsTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="8">
                    <div class="empty-state-content">
                        <p>Nessuna bobina registrata nel magazzino.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    let filteredSpools = spools.filter(spool => {
        const remaining = spool.remainingWeight !== undefined ? spool.remainingWeight : spool.weight;
        const qty = spool.quantity || 0;
        if (activeSpoolsStockFilter === 'available') {
            return remaining > 0 && qty > 0;
        } else if (activeSpoolsStockFilter === 'depleted') {
            return remaining <= 0 || qty <= 0;
        }
        return true;
    });

    filteredSpools = filteredSpools.filter(spool => {
        if (activeColorFilter === 'Tutti') return true;
        const color = getSpoolColor(spool) || 'Standard';
        return color === activeColorFilter;
    });

    if (filteredSpools.length === 0) {
        spoolsTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="8">
                    <div class="empty-state-content">
                        <p>Nessuna bobina con colore "${activeColorFilter}".</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filteredSpools.forEach(spool => {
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
        const colorText = spool.color ? escapeHTML(spool.color) : '<span style="color: var(--text-muted);">-</span>';

        let statusClass = 'in-stock';
        let statusText = 'Disponibile';
        if (remaining <= 10 || spool.quantity <= 0) {
            statusClass = 'out-of-stock';
            statusText = 'Esaurito';
        } else if (remaining <= 100) {
            statusClass = 'low-stock';
            statusText = 'Low Stock';
        }
        const statusBadge = `<span class="status-badge ${statusClass}">${statusText}</span>`;

        tr.innerHTML = `
            <td>
                <span style="font-weight:600;">${escapeHTML(spool.brand)}</span>
                <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${escapeHTML(spool.material)}</div>
            </td>
            <td>
                <span class="spool-color-badge">${colorText}</span>
            </td>
            <td>${statusBadge}</td>
            <td>
                <div class="spool-level-container">
                    <div class="spool-level-text">${remaining.toFixed(0)}g / ${spool.weight}g (${pct}%)</div>
                    <div class="spool-level-bar">
                        <div class="spool-level-fill" style="width: ${pct}%"></div>
                    </div>
                </div>
            </td>
            <td>
                <div class="quantity-control-wrapper">
                    <button type="button" class="btn-qty-adjust decrease-spool-qty" data-id="${spool.id}">-</button>
                    <span class="spool-qty-val">${spool.quantity !== undefined ? spool.quantity : 1}</span>
                    <button type="button" class="btn-qty-adjust increase-spool-qty" data-id="${spool.id}">+</button>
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

        // Attach listeners
        tr.querySelector('.decrease-spool-qty').addEventListener('click', async (e) => {
            e.stopPropagation();
            if (spool.quantity > 1) {
                spool.quantity -= 1;
                try {
                    await window.pywebview.api.update_spool_quantity(spool.id, spool.quantity);
                    tr.querySelector('.spool-qty-val').textContent = spool.quantity;
                    populateSpoolDropdown();
                    renderColorFilters();
                } catch(err) {
                    console.error("Failed to update spool quantity", err);
                }
            }
        });

        tr.querySelector('.increase-spool-qty').addEventListener('click', async (e) => {
            e.stopPropagation();
            spool.quantity = (spool.quantity !== undefined ? spool.quantity : 1) + 1;
            try {
                await window.pywebview.api.update_spool_quantity(spool.id, spool.quantity);
                tr.querySelector('.spool-qty-val').textContent = spool.quantity;
                populateSpoolDropdown();
                renderColorFilters();
            } catch(err) {
                console.error("Failed to update spool quantity", err);
            }
        });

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
        if (history.length === 0 && spools.length === 0 && sales.length === 0 && prints.length === 0) {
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
                prints: prints,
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
// SALES / WAREHOUSE LOGIC & MONTH FILTER
// -------------------------------------------------------------

function getCurrentMonthKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
}

function getPreviousMonthKey() {
    const now = new Date();
    now.setDate(1);
    now.setMonth(now.getMonth() - 1);
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
}

function getSaleMonthKey(saleDate) {
    if (!saleDate) return '';
    const d = new Date(saleDate);
    if (isNaN(d.getTime())) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
}

function formatMonthYearLabel(monthKey, lang = settings.language || 'it') {
    if (!monthKey || monthKey === 'all') {
        return lang === 'en' ? 'All periods' : 'Tutti i periodi';
    }
    const parts = monthKey.split('-').map(Number);
    if (parts.length < 2 || isNaN(parts[0]) || isNaN(parts[1])) return monthKey;
    const date = new Date(parts[0], parts[1] - 1, 1);
    const locale = lang === 'en' ? 'en-US' : 'it-IT';
    const monthName = date.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
    const formatted = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    const currKey = getCurrentMonthKey();
    const prevKey = getPreviousMonthKey();

    if (monthKey === currKey) {
        return `${formatted} (${lang === 'en' ? 'This month' : 'Questo mese'})`;
    } else if (monthKey === prevKey) {
        return `${formatted} (${lang === 'en' ? 'Last month' : 'Mese scorso'})`;
    }
    return formatted;
}

function getFilteredSales() {
    if (!currentSalesMonthFilter || currentSalesMonthFilter === 'all') {
        return sales;
    }
    return sales.filter(s => getSaleMonthKey(s.date) === currentSalesMonthFilter);
}

function renderSalesMonthFilterOptions() {
    const select = document.getElementById('filter-sales-month');
    if (!select) return;

    const lang = settings.language || 'it';
    const currKey = getCurrentMonthKey();
    const prevKey = getPreviousMonthKey();

    // Distinct months
    const monthSet = new Set();
    monthSet.add(currKey);
    monthSet.add(prevKey);

    if (Array.isArray(sales)) {
        sales.forEach(sale => {
            const k = getSaleMonthKey(sale.date);
            if (k) monthSet.add(k);
        });
    }

    const sortedMonths = Array.from(monthSet).sort().reverse();

    select.innerHTML = '';

    const optAll = document.createElement('option');
    optAll.value = 'all';
    optAll.textContent = lang === 'en' ? 'All periods' : 'Tutti i periodi';
    select.appendChild(optAll);

    sortedMonths.forEach(mKey => {
        const opt = document.createElement('option');
        opt.value = mKey;
        opt.textContent = formatMonthYearLabel(mKey, lang);
        select.appendChild(opt);
    });

    const exists = Array.from(select.options).some(o => o.value === currentSalesMonthFilter);
    if (exists) {
        select.value = currentSalesMonthFilter;
    } else {
        currentSalesMonthFilter = 'all';
        select.value = 'all';
    }

    updateSalesFilterUI();
}

function updateSalesFilterUI() {
    const btnAll = document.getElementById('filter-sales-all');
    const btnCurr = document.getElementById('filter-sales-current');
    const btnPrev = document.getElementById('filter-sales-previous');
    const select = document.getElementById('filter-sales-month');

    if (btnAll) btnAll.classList.remove('active');
    if (btnCurr) btnCurr.classList.remove('active');
    if (btnPrev) btnPrev.classList.remove('active');

    const currKey = getCurrentMonthKey();
    const prevKey = getPreviousMonthKey();

    if (currentSalesMonthFilter === 'all') {
        if (btnAll) btnAll.classList.add('active');
    } else if (currentSalesMonthFilter === currKey) {
        if (btnCurr) btnCurr.classList.add('active');
    } else if (currentSalesMonthFilter === prevKey) {
        if (btnPrev) btnPrev.classList.add('active');
    }

    if (select && select.value !== currentSalesMonthFilter) {
        select.value = currentSalesMonthFilter;
    }
}

function setSalesMonthFilter(filterKey) {
    currentSalesMonthFilter = filterKey || 'all';
    updateSalesFilterUI();
    renderSales();
    renderSalesDashboard();
}

async function loadSales() {
    try {
        sales = await window.pywebview.api.get_sales();
    } catch (e) {
        console.error("Failed to load sales", e);
        sales = [];
    }
    renderSalesMonthFilterOptions();
}

async function loadPrints() {
    try {
        prints = await window.pywebview.api.get_prints();
    } catch (e) {
        console.error("Failed to load prints", e);
        prints = [];
    }
}

function setupSalesEvents() {
    let activeSuggestionIndex = -1;
    let currentSuggestions = [];

    function selectSuggestion(item) {
        saleProjectSearch.value = item.name + (item.color ? ' (' + item.color + ')' : '');
        saleProjectId.value = item.id;
        autocompleteSuggestions.style.display = 'none';
        
        const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        salePreviewCost.textContent = fmt(item.productionCost);
        salePreviewSuggested.textContent = fmt(item.retailPrice);
        salePriceInput.value = item.retailPrice.toFixed(2);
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

        currentSuggestions = prints.filter(item => 
            (item.quantity || 0) > 0 &&
            (item.name.toLowerCase().includes(query) || (item.color && item.color.toLowerCase().includes(query)))
        );

        if (currentSuggestions.length === 0) {
            autocompleteSuggestions.innerHTML = `<div class="no-suggestions">${settings.language === 'en' ? 'No items found in stock' : 'Nessun articolo trovato in magazzino'}</div>`;
            autocompleteSuggestions.style.display = 'block';
            return;
        }

        currentSuggestions.forEach((item, idx) => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.setAttribute('data-id', item.id);
            
            const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const colorStr = item.color ? ` (${item.color})` : '';
            div.innerHTML = `
                <span class="suggestion-name">${escapeHTML(item.name)}${escapeHTML(colorStr)}</span>
                <span class="suggestion-meta">${settings.language === 'en' ? 'Stock' : 'Disp'}: <strong>${item.quantity} pz</strong> | Prod: ${fmt(item.productionCost)} | ${settings.language === 'en' ? 'Retail' : 'Suggerito'}: ${fmt(item.retailPrice)}</span>
            `;

            div.addEventListener('click', () => {
                selectSuggestion(item);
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

        const printId = saleProjectId.value;
        const typedName = saleProjectSearch.value.trim();
        
        let printItem = prints.find(p => p.id === printId);
        
        // Fallback: search in prints
        if (!printItem && typedName) {
            const matches = prints.filter(p => {
                const display = p.name + (p.color ? ` (${p.color})` : '');
                return display.toLowerCase() === typedName.toLowerCase() || p.name.toLowerCase() === typedName.toLowerCase();
            });
            if (matches.length === 1) {
                printItem = matches[0];
            }
        }

        if (!printItem) {
            showToast(settings.language === 'en' ? "Please select a valid item from the prints stock!" : "Seleziona un articolo valido dal magazzino stampe!");
            return;
        }

        const saleQty = parseInt(saleQuantityInput.value) || 1;
        if (saleQty > printItem.quantity) {
            showToast(settings.language === 'en' 
                ? `Only ${printItem.quantity} units available in stock!` 
                : `Disponibili solo ${printItem.quantity} unità in magazzino!`);
            return;
        }

        const newSale = {
            id: 'sale_' + Date.now(),
            projectId: printItem.projectId,
            date: new Date().toISOString(),
            name: printItem.name + (printItem.color ? ` (${printItem.color})` : ''),
            image: printItem.image || null,
            productionCost: printItem.productionCost,
            suggestedPrice: printItem.retailPrice,
            sellingPrice: parseFloat(salePriceInput.value) || 0,
            quantity: saleQty
        };

        try {
            await window.pywebview.api.add_sale(newSale);
            sales.push(newSale);

            // Deduct stock quantity
            const remainingQty = printItem.quantity - saleQty;
            await window.pywebview.api.update_print_quantity(printItem.id, remainingQty);
            printItem.quantity = remainingQty;

            // Reset form
            saleProjectSearch.value = '';
            saleProjectId.value = '';
            saleQuantityInput.value = '1';
            salePriceInput.value = '';
            salePreviewInfo.style.display = 'none';

            renderSalesMonthFilterOptions();
            renderSales();
            renderSalesDashboard();
            renderPrints();
            showToast(settings.language === 'en' ? "Sale registered and stock updated!" : "Vendita registrata e magazzino aggiornato!");
        } catch (err) {
            console.error("Failed to add sale", err);
            showToast(settings.language === 'en' ? "Error saving the sale!" : "Errore durante la registrazione della vendita!");
        }
    });

    // Month filter events
    const filterSalesAll = document.getElementById('filter-sales-all');
    const filterSalesCurrent = document.getElementById('filter-sales-current');
    const filterSalesPrevious = document.getElementById('filter-sales-previous');
    const filterSalesMonth = document.getElementById('filter-sales-month');

    if (filterSalesAll) {
        filterSalesAll.addEventListener('click', () => {
            setSalesMonthFilter('all');
        });
    }

    if (filterSalesCurrent) {
        filterSalesCurrent.addEventListener('click', () => {
            setSalesMonthFilter(getCurrentMonthKey());
        });
    }

    if (filterSalesPrevious) {
        filterSalesPrevious.addEventListener('click', () => {
            setSalesMonthFilter(getPreviousMonthKey());
        });
    }

    if (filterSalesMonth) {
        filterSalesMonth.addEventListener('change', (e) => {
            setSalesMonthFilter(e.target.value);
        });
    }

    if (exportSalesCsvBtn) {
        exportSalesCsvBtn.addEventListener('click', async () => {
            const filteredSales = getFilteredSales();
            if (filteredSales.length === 0) {
                showToast(settings.language === 'en' 
                    ? "No sales in the selected period to export!" 
                    : "Nessuna vendita nel periodo selezionato da esportare!");
                return;
            }
            try {
                const result = await window.pywebview.api.export_sales_csv(currentSalesMonthFilter);
                if (result && result.success) {
                    showToast(settings.language === 'en' ? "Sales report CSV exported successfully!" : "Report vendite CSV esportato con successo!");
                } else if (result && result.cancelled) {
                    // Cancelled
                } else {
                    showToast((settings.language === 'en' ? "Error exporting CSV: " : "Errore durante l'esportazione CSV: ") + (result ? result.error : "Errore sconosciuto"));
                }
            } catch (e) {
                console.error("CSV Export error", e);
                showToast(settings.language === 'en' ? "Error exporting CSV report." : "Errore durante l'esportazione del report CSV.");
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

    const lang = settings.language || 'it';
    const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const countBadge = document.getElementById('sales-count-badge');

    const filteredSales = getFilteredSales();

    // Update count badge
    if (countBadge) {
        if (currentSalesMonthFilter === 'all') {
            countBadge.textContent = `${sales.length} ${sales.length === 1 ? (lang === 'en' ? 'sale' : 'vendita') : (lang === 'en' ? 'sales' : 'vendite')}`;
        } else {
            countBadge.textContent = `${filteredSales.length} / ${sales.length} ${lang === 'en' ? 'sales' : 'vendite'}`;
        }
    }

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
                        <p data-i18n="sales-empty">${lang === 'en' ? 'No sales registered.' : 'Nessuna vendita registrata.'}</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    if (filteredSales.length === 0) {
        const periodName = formatMonthYearLabel(currentSalesMonthFilter, lang);
        salesTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="7">
                    <div class="empty-state-content">
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <p>${lang === 'en' ? `No sales registered for ${periodName}.` : `Nessuna vendita registrata per ${periodName}.`}</p>
                        <button type="button" class="btn btn-secondary btn-sm" id="btn-sales-reset-filter" style="margin-top: 10px;">
                            ${lang === 'en' ? 'Show All Sales' : 'Mostra Tutte le Vendite'}
                        </button>
                    </div>
                </td>
            </tr>
        `;
        const resetBtn = document.getElementById('btn-sales-reset-filter');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => setSalesMonthFilter('all'));
        }
        return;
    }

    // Sort by date descending
    const sortedSales = [...filteredSales].sort((a, b) => new Date(b.date) - new Date(a.date));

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

        // Format date and time
        const dateObj = sale.date ? new Date(sale.date) : null;
        const formattedDate = dateObj && !isNaN(dateObj.getTime())
            ? dateObj.toLocaleDateString(lang === 'en' ? 'en-US' : 'it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' +
              dateObj.toLocaleTimeString(lang === 'en' ? 'en-US' : 'it-IT', { hour: '2-digit', minute: '2-digit' })
            : '';

        tr.innerHTML = `
            <td>${imageCell}</td>
            <td>
                <div style="font-weight: 600;">${escapeHTML(sale.name)}</div>
                ${formattedDate ? `
                    <div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 3px; display: inline-flex; align-items: center; gap: 4px;">
                        <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>${formattedDate}</span>
                    </div>
                ` : ''}
            </td>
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
    const lang = settings.language || 'it';
    const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const periodBadge = document.getElementById('sales-dashboard-period-badge');
    if (periodBadge) {
        if (currentSalesMonthFilter === 'all') {
            periodBadge.textContent = lang === 'en' ? 'All time' : 'Tutto lo storico';
        } else {
            periodBadge.textContent = formatMonthYearLabel(currentSalesMonthFilter, lang);
        }
    }

    let totalExpenses = 0;
    let totalRevenue = 0;
    let totalQty = 0;

    const filteredSales = getFilteredSales();

    filteredSales.forEach(sale => {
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
    updateMoodFace(netProfit, totalExpenses, filteredSales.length);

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

function updateMoodFace(netProfit, totalExpenses, saleCount = null) {
    // Remove previous states
    moodFaceWrapper.classList.remove('mood-happy', 'mood-neutral', 'mood-sad');

    const count = saleCount !== null ? saleCount : sales.length;

    if (count === 0) {
        // Default / no data
        moodMouth.setAttribute('d', 'M 38 75 L 82 75');
        moodLabel.textContent = settings.language === 'en' ? 'No data' : 'Nessun dato';
        return;
    }

    if (netProfit > 0.01) {
        // Happy 😊
        moodFaceWrapper.classList.add('mood-happy');
        moodMouth.setAttribute('d', 'M 38 70 Q 60 92 82 70');
        moodLabel.textContent = settings.language === 'en' ? 'Profitable! 🎉' : 'In Profitto! 🎉';
    } else if (netProfit < -0.01) {
        // Sad 😢
        moodFaceWrapper.classList.add('mood-sad');
        moodMouth.setAttribute('d', 'M 38 82 Q 60 62 82 82');
        moodLabel.textContent = settings.language === 'en' ? 'In Loss 📉' : 'In Perdita 📉';
    } else {
        // Neutral 😐
        moodFaceWrapper.classList.add('mood-neutral');
        moodMouth.setAttribute('d', 'M 38 76 L 82 76');
        moodLabel.textContent = settings.language === 'en' ? 'Break Even ⚖️' : 'In Pareggio ⚖️';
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
            renderSalesMonthFilterOptions();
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
                <p style="color: var(--text-muted);">${settings.language === 'en' ? 'No sales registered for trend.' : 'Nessuna vendita registrata per l\'andamento.'}</p>
            </div>
        `;
        return;
    }

    const lang = settings.language || 'it';

    // Group sales by month (Format: YYYY-MM)
    const grouped = {};
    sales.forEach(sale => {
        const date = new Date(sale.date);
        const year = date.getFullYear();
        const monthNum = String(date.getMonth() + 1).padStart(2, '0');
        const key = `${year}-${monthNum}`;

        if (!grouped[key]) {
            grouped[key] = {
                key: key,
                label: date.toLocaleDateString(lang === 'en' ? 'en-US' : 'it-IT', { month: 'short', year: 'numeric' }),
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
                <p style="color: var(--text-muted);">${lang === 'en' ? 'No monthly data available.' : 'Nessun dato mensile disponibile.'}</p>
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
        const isCurrentFilter = currentSalesMonthFilter === displayKeys[idx];
        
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

        const highlightPill = isCurrentFilter ? `
            <rect x="${xCenter - bandWidth / 2 + 3}" y="${paddingTop - 4}" width="${bandWidth - 6}" height="${chartHeight + 10}" rx="6" fill="rgba(250, 204, 21, 0.08)" stroke="rgba(250, 204, 21, 0.35)" stroke-width="1.5" stroke-dasharray="3,3" />
        ` : '';

        const clickTitle = lang === 'en'
            ? `Click to filter sales for ${m.label}`
            : `Clicca per filtrare le vendite di ${m.label}`;

        bars.push(`
            <g class="chart-month-group" data-month="${displayKeys[idx]}" style="cursor: pointer;">
                <title>${clickTitle}</title>
                ${highlightPill}
                <rect x="${xCenter - bandWidth / 2 + 2}" y="${paddingTop - 6}" width="${bandWidth - 4}" height="${chartHeight + 14}" fill="transparent" />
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
            </g>
        `);

        labels.push(`
            <text x="${xCenter}" y="${svgHeight - 10}" class="chart-label-text" style="${isCurrentFilter ? 'fill: var(--accent); font-weight: 700; cursor: pointer;' : 'cursor: pointer;'}">${m.label}</text>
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

    container.querySelectorAll('.chart-month-group').forEach(group => {
        group.addEventListener('click', () => {
            const m = group.getAttribute('data-month');
            if (m) {
                if (currentSalesMonthFilter === m) {
                    setSalesMonthFilter('all');
                } else {
                    setSalesMonthFilter(m);
                }
            }
        });
    });
}

// -------------------------------------------------------------
// PRINTS STOCK LOGIC
// -------------------------------------------------------------

function setupPrintsEvents() {
    const filterPrintsAll = document.getElementById('filter-prints-all');
    const filterPrintsAvailable = document.getElementById('filter-prints-available');
    const filterPrintsDepleted = document.getElementById('filter-prints-depleted');

    const updatePrintFiltersUI = () => {
        [filterPrintsAll, filterPrintsAvailable, filterPrintsDepleted].forEach(btn => {
            if (btn) btn.classList.remove('active');
        });
        if (activePrintsStockFilter === 'all' && filterPrintsAll) filterPrintsAll.classList.add('active');
        if (activePrintsStockFilter === 'available' && filterPrintsAvailable) filterPrintsAvailable.classList.add('active');
        if (activePrintsStockFilter === 'depleted' && filterPrintsDepleted) filterPrintsDepleted.classList.add('active');
    };

    if (filterPrintsAll) {
        filterPrintsAll.addEventListener('click', () => {
            activePrintsStockFilter = 'all';
            updatePrintFiltersUI();
            renderPrints();
        });
    }
    if (filterPrintsAvailable) {
        filterPrintsAvailable.addEventListener('click', () => {
            activePrintsStockFilter = 'available';
            updatePrintFiltersUI();
            renderPrints();
        });
    }
    if (filterPrintsDepleted) {
        filterPrintsDepleted.addEventListener('click', () => {
            activePrintsStockFilter = 'depleted';
            updatePrintFiltersUI();
            renderPrints();
        });
    }

    let activeSuggestionIndex = -1;
    let currentSuggestions = [];

    function selectSuggestion(project) {
        printProjectSearch.value = project.name;
        printProjectId.value = project.id;
        printAutocompleteSuggestions.style.display = 'none';
    }

    function updateSuggestions() {
        const query = printProjectSearch.value.trim().toLowerCase();
        printAutocompleteSuggestions.innerHTML = '';
        activeSuggestionIndex = -1;

        if (!query) {
            printAutocompleteSuggestions.style.display = 'none';
            currentSuggestions = [];
            return;
        }

        currentSuggestions = history.filter(project => 
            project.name.toLowerCase().includes(query)
        );

        if (currentSuggestions.length === 0) {
            printAutocompleteSuggestions.innerHTML = `<div class="no-suggestions">${settings.language === 'en' ? 'No projects found' : 'Nessun progetto trovato'}</div>`;
            printAutocompleteSuggestions.style.display = 'block';
            return;
        }

        currentSuggestions.forEach((project, idx) => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.setAttribute('data-id', project.id);
            
            const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            div.innerHTML = `
                <span class="suggestion-name">${escapeHTML(project.name)}</span>
                <span class="suggestion-meta">${settings.language === 'en' ? 'Production' : 'Produzione'}: ${fmt(project.costs.totalProduction)} | ${settings.language === 'en' ? 'Suggested' : 'Suggerito'}: ${fmt(project.retailPrice)}</span>
            `;

            div.addEventListener('click', () => {
                selectSuggestion(project);
            });

            printAutocompleteSuggestions.appendChild(div);
        });

        printAutocompleteSuggestions.style.display = 'block';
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
    printProjectSearch.addEventListener('input', () => {
        if (!printProjectSearch.value.trim()) {
            printProjectId.value = '';
        }
        updateSuggestions();
    });

    printProjectSearch.addEventListener('focus', () => {
        if (printProjectSearch.value.trim()) {
            updateSuggestions();
        }
    });

    // Keyboard navigation
    printProjectSearch.addEventListener('keydown', (e) => {
        const items = printAutocompleteSuggestions.querySelectorAll('.suggestion-item');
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
            printAutocompleteSuggestions.style.display = 'none';
        }
    });

    // Close suggestions on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#print-project-autocomplete-container')) {
            printAutocompleteSuggestions.style.display = 'none';
        }
    });

    if (searchPrints) {
        searchPrints.addEventListener('input', renderPrints);
    }

    // Cancel Edit Button
    const cancelBtn = document.getElementById('print-cancel-edit');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', cancelEditPrint);
    }

    // Form submission
    printForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const projectId = printProjectId.value;
        const typedName = printProjectSearch.value.trim();
        const color = printColorInput.value.trim();
        const quantity = parseInt(printQuantityInput.value) || 1;

        let project = history.find(p => p.id === projectId);

        // Fallback: search for unique exact name match if ID is missing
        if (!project && typedName) {
            const matches = history.filter(p => p.name.toLowerCase() === typedName.toLowerCase());
            if (matches.length === 1) {
                project = matches[0];
            }
        }

        const existingPrint = editingPrintId ? prints.find(p => p.id === editingPrintId) : null;

        const newPrint = {
            id: editingPrintId || ('print_' + Date.now()),
            projectId: project ? project.id : (existingPrint ? existingPrint.projectId : null),
            name: project ? project.name : typedName,
            color: color,
            quantity: quantity,
            productionCost: project ? project.costs.totalProduction : (existingPrint ? existingPrint.productionCost : 0.0),
            retailPrice: project ? project.retailPrice : (existingPrint ? existingPrint.retailPrice : 0.0),
            image: project ? project.image : (existingPrint ? existingPrint.image : null)
        };

        try {
            const success = await window.pywebview.api.add_print(newPrint);
            if (success) {
                if (editingPrintId) {
                    prints = prints.map(p => p.id === editingPrintId ? newPrint : p);
                    cancelEditPrint();
                } else {
                    prints.push(newPrint);
                    // Reset form
                    printProjectSearch.value = '';
                    printProjectId.value = '';
                    printColorInput.value = '';
                    printQuantityInput.value = '1';
                }

                renderPrints();
                showToast(settings.language === 'en' ? "Print saved to stock!" : "Stampa salvata nel magazzino!");
            } else {
                showToast(settings.language === 'en' ? "Error saving the print!" : "Errore durante il salvataggio della stampa!");
            }
        } catch (err) {
            console.error("Failed to add print", err);
            showToast(settings.language === 'en' ? "Error saving the print!" : "Errore durante il salvataggio della stampa!");
        }
    });
}

function renderPrints() {
    // Calculate and update warehouse stats
    let totalQty = 0;
    let totalCost = 0;
    let totalValue = 0;
    prints.forEach(p => {
        const qty = p.quantity || 0;
        totalQty += qty;
        totalCost += (p.productionCost || 0) * qty;
        totalValue += (p.retailPrice || 0) * qty;
    });

    const fmtStatPrice = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (statPrintsTotalQty) statPrintsTotalQty.textContent = `${totalQty} pz`;
    if (statPrintsTotalCost) statPrintsTotalCost.textContent = fmtStatPrice(totalCost);
    if (statPrintsTotalValue) statPrintsTotalValue.textContent = fmtStatPrice(totalValue);

    printsTbody.innerHTML = '';

    if (prints.length === 0) {
        printsTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="7">
                    <div class="empty-state-content">
                        <p>${settings.language === 'en' ? 'No prints registered in stock. Add one on the left.' : 'Nessuna stampa registrata nel magazzino. Aggiungine una a sinistra.'}</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    let filteredList = prints;
    if (activePrintsStockFilter === 'available') {
        filteredList = prints.filter(item => (item.quantity || 0) > 0);
    } else if (activePrintsStockFilter === 'depleted') {
        filteredList = prints.filter(item => (item.quantity || 0) <= 0);
    }

    const query = searchPrints ? searchPrints.value.toLowerCase().trim() : '';
    filteredList = filteredList.filter(item => {
        return item.name.toLowerCase().includes(query) || (item.color && item.color.toLowerCase().includes(query));
    });

    if (filteredList.length === 0) {
        printsTbody.innerHTML = `
            <tr class="empty-state">
                <td colspan="7">
                    <div class="empty-state-content">
                        <p>${settings.language === 'en' ? 'No prints match your search.' : 'Nessuna stampa corrisponde alla ricerca.'}</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    const fmt = val => '€ ' + val.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    filteredList.forEach(item => {
        const tr = document.createElement('tr');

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

        const colorText = item.color ? escapeHTML(item.color) : '<span style="color: var(--text-muted);">-</span>';

        // Value display: format production cost and retail price
        let valueText = '';
        if (item.productionCost || item.retailPrice) {
            valueText = `
                <div style="font-size:0.85rem; font-weight: 500; color: var(--color-hardware);">Prod: ${fmt(item.productionCost)}</div>
                <div style="font-size:0.85rem; font-weight: 600; color: var(--color-energy); margin-top:2px;">Cons: ${fmt(item.retailPrice)}</div>
            `;
        } else {
            valueText = `<span style="color: var(--text-muted);">-</span>`;
        }

        const statusClass = (item.quantity || 0) <= 0 ? 'out-of-stock' : 'in-stock';
        const statusText = (item.quantity || 0) <= 0 ? (settings.language === 'en' ? 'Depleted' : 'Esaurito') : (settings.language === 'en' ? 'In Stock' : 'Disponibile');
        const statusBadge = `<span class="status-badge ${statusClass}">${statusText}</span>`;

        tr.innerHTML = `
            <td>${imageCell}</td>
            <td>
                <span style="font-weight: 600;">${escapeHTML(item.name)}</span>
            </td>
            <td>
                <span class="spool-color-badge">${colorText}</span>
            </td>
            <td>${statusBadge}</td>
            <td>
                <div class="quantity-control-wrapper">
                    <button type="button" class="btn-qty-adjust decrease-print-qty" data-id="${item.id}">-</button>
                    <input type="number" min="0" class="spool-qty-input-inline print-qty-val" data-id="${item.id}" value="${item.quantity !== undefined ? item.quantity : 1}">
                    <button type="button" class="btn-qty-adjust increase-print-qty" data-id="${item.id}">+</button>
                </div>
            </td>
            <td>${valueText}</td>
            <td>
                <div class="actions-cell">
                    <button class="btn-icon edit-print-btn" data-id="${item.id}" title="${settings.language === 'en' ? 'Edit Print' : 'Modifica Stampa'}">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="btn-icon delete-print-btn" data-id="${item.id}" title="${settings.language === 'en' ? 'Remove Print' : 'Rimuovi Stampa'}">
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

        // Attach listeners
        const qtyInput = tr.querySelector('.print-qty-val');
        
        qtyInput.addEventListener('change', async (e) => {
            let newQty = parseInt(e.target.value);
            if (isNaN(newQty) || newQty < 0) {
                newQty = 0;
            }
            e.target.value = newQty;
            try {
                const success = await window.pywebview.api.update_print_quantity(item.id, newQty);
                if (success) {
                    item.quantity = newQty;
                    renderPrints();
                }
            } catch(err) {
                console.error("Failed to update print quantity", err);
            }
        });

        qtyInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                qtyInput.blur();
            }
        });

        tr.querySelector('.decrease-print-qty').addEventListener('click', async (e) => {
            e.stopPropagation();
            if (item.quantity > 0) {
                const newQty = item.quantity - 1;
                try {
                    const success = await window.pywebview.api.update_print_quantity(item.id, newQty);
                    if (success) {
                        item.quantity = newQty;
                        renderPrints();
                    }
                } catch(err) {
                    console.error("Failed to update print quantity", err);
                }
            }
        });

        tr.querySelector('.increase-print-qty').addEventListener('click', async (e) => {
            e.stopPropagation();
            const newQty = (item.quantity !== undefined ? item.quantity : 1) + 1;
            try {
                const success = await window.pywebview.api.update_print_quantity(item.id, newQty);
                if (success) {
                    item.quantity = newQty;
                    renderPrints();
                }
            } catch(err) {
                console.error("Failed to update print quantity", err);
            }
        });

        tr.querySelector('.edit-print-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            startEditPrint(item);
        });

        tr.querySelector('.delete-print-btn').addEventListener('click', async (e) => {
            e.stopPropagation();
            const confirmMsg = settings.language === 'en' 
                ? "Are you sure you want to remove this printed item from the stock?" 
                : "Sei sicuro di voler rimuovere questo articolo stampato dal magazzino?";
            if (confirm(confirmMsg)) {
                try {
                    const success = await window.pywebview.api.delete_print(item.id);
                    if (success) {
                        prints = prints.filter(p => p.id !== item.id);
                        renderPrints();
                        showToast(settings.language === 'en' ? "Print removed from stock!" : "Stampa rimossa dal magazzino!");
                    } else {
                        showToast(settings.language === 'en' ? "Error removing the print!" : "Errore durante la rimozione della stampa!");
                    }
                } catch(err) {
                    console.error("Failed to delete print", err);
                    showToast(settings.language === 'en' ? "Error removing the print!" : "Errore durante la rimozione della stampa!");
                }
            }
        });

        printsTbody.appendChild(tr);
    });
}

function startEditPrint(item) {
    editingPrintId = item.id;
    printProjectSearch.value = item.name;
    printProjectId.value = item.projectId || '';
    printColorInput.value = item.color || '';
    printQuantityInput.value = item.quantity !== undefined ? item.quantity : 1;
    
    // Change button text
    const saveBtn = printForm.querySelector('button[type="submit"]');
    if (saveBtn) {
        saveBtn.textContent = settings.language === 'en' ? 'Save Changes' : 'Salva Modifiche';
        saveBtn.removeAttribute('data-i18n'); // prevent i18n override
    }
    
    const cancelBtn = document.getElementById('print-cancel-edit');
    if (cancelBtn) {
        cancelBtn.style.display = 'block';
    }
}

function cancelEditPrint() {
    editingPrintId = null;
    printProjectSearch.value = '';
    printProjectId.value = '';
    printColorInput.value = '';
    printQuantityInput.value = '1';
    
    const saveBtn = printForm.querySelector('button[type="submit"]');
    if (saveBtn) {
        saveBtn.textContent = settings.language === 'en' ? 'Add to Stock' : 'Aggiungi a Magazzino';
        saveBtn.setAttribute('data-i18n', 'prints-btn-save');
    }
    
    const cancelBtn = document.getElementById('print-cancel-edit');
    if (cancelBtn) {
        cancelBtn.style.display = 'none';
    }
}

