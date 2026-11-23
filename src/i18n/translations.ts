import { PaymentMethod, SaleStatus } from "../types/sale";

export type Language = "en" | "pt-BR";

export interface Translations {
  nav: {
    overview: string;
    sales: string;
    settings: string;
    theme: string;
    dark: string;
    light: string;
    language: string;
    switchThemeTo: (next: "dark" | "light") => string;
    switchLanguage: string;
  };
  routes: {
    overviewTitle: string;
    overviewSubtitle: string;
    salesTitle: string;
    salesSubtitle: string;
    saleDetailTitle: string;
    saleDetailSubtitle: string;
    settingsTitle: string;
    settingsSubtitle: string;
    notFoundTitle: string;
    notFoundSubtitle: string;
  };
  dateRange: {
    startDate: string;
    endDate: string;
    ariaLabel: string;
    presetsAriaLabel: string;
  };
  status: Record<SaleStatus, string>;
  paymentMethods: Record<PaymentMethod, string>;
  overview: {
    grossVolume: string;
    activeTransactions: (count: number) => string;
    paid: string;
    settledPayments: (count: number) => string;
    processing: string;
    pendingSettlement: (count: number) => string;
    approvalRate: string;
    failedSummary: (count: number, formattedAmount: string) => string;
    dailyRevenueTrend: string;
    totalTransactionsInPeriod: (count: number) => string;
    paymentMethodBreakdown: string;
    paymentBreakdownSubtitle: string;
    noPaymentBreakdownTitle: string;
    noPaymentBreakdownDesc: string;
    transactionsCount: (count: number) => string;
    percentOfVolume: (share: number) => string;
    noChartActivityTitle: string;
    noChartActivityDesc: string;
    loadErrorTitle: string;
    tryAgain: string;
  };
  sales: {
    searchLabel: string;
    searchPlaceholder: string;
    statusLabel: string;
    allStatuses: string;
    paymentLabel: string;
    allMethods: string;
    sortLabel: string;
    sortNewest: string;
    sortOldest: string;
    sortAmountDesc: string;
    sortAmountAsc: string;
    sortCustomerAsc: string;
    exportCsv: string;
    zeroTransactions: string;
    showingRange: (from: number, to: number, total: number) => string;
    clearFilters: string;
    noMatchingTitle: string;
    noMatchingDesc: string;
    noInDateRangeTitle: string;
    noInDateRangeDesc: string;
    colId: string;
    colCustomer: string;
    colDate: string;
    colMethod: string;
    colStatus: string;
    colAmount: string;
    pageOf: (current: number, total: number) => string;
    previous: string;
    next: string;
    loadErrorTitle: string;
    tryAgain: string;
  };
  receipt: {
    backToSales: string;
    printReceipt: string;
    baseUsd: (formattedUsd: string) => string;
    progressAriaLabel: string;
    stepCreated: string;
    stepAuthorized: string;
    stepVerified: string;
    stepIssuerRejected: string;
    stepSettled: string;
    stepSettling: string;
    stepDeclined: string;
    stepFundsCaptured: string;
    stepInProgress: string;
    stepPaymentFailed: string;
    transactionId: string;
    copyId: string;
    copied: string;
    plan: string;
    timestamp: string;
    paymentMethod: string;
    installments: string;
    singlePayment: string;
    installmentsOf: (count: number, formattedEach: string) => string;
    notFoundTitle: string;
    notFoundDesc: (id: string) => string;
    loadErrorTitle: string;
    tryAgain: string;
  };
  settings: {
    appearanceTitle: string;
    appearanceDesc: string;
    darkMode: string;
    lightMode: string;
    languageTitle: string;
    languageDesc: string;
    english: string;
    portuguese: string;
    currencyTitle: string;
    currencyDesc: string;
    usdOption: string;
    brlOption: string;
    liveFxTitle: string;
    liveFxHint: string;
    activeRate: string;
    liveEcbRate: (date: string | null) => string;
    updating: string;
    offlineFallbackRate: string;
    refreshRate: string;
    resetDefaults: string;
  };
  notFound: {
    title: string;
    description: string;
    backToOverview: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      overview: "Overview",
      sales: "Sales",
      settings: "Settings",
      theme: "Theme",
      dark: "Dark",
      light: "Light",
      language: "Language",
      switchThemeTo: next => `Switch to ${next} mode`,
      switchLanguage: "Switch language to Portuguese",
    },
    routes: {
      overviewTitle: "Overview",
      overviewSubtitle: "Revenue performance, daily trends, and payment mix",
      salesTitle: "Sales",
      salesSubtitle: "Search, filter, sort, and export customer transactions",
      saleDetailTitle: "Transaction Details",
      saleDetailSubtitle: "Individual payment receipt and settlement metadata",
      settingsTitle: "Settings",
      settingsSubtitle: "Appearance, language, display currency, and live FX",
      notFoundTitle: "Page Not Found",
      notFoundSubtitle: "The requested view does not exist",
    },
    dateRange: {
      startDate: "Start Date",
      endDate: "End Date",
      ariaLabel: "Date range filter",
      presetsAriaLabel: "Quick month presets",
    },
    status: {
      paid: "Paid",
      processing: "Processing",
      failed: "Failed",
    },
    paymentMethods: {
      card: "Credit Card",
      wallet: "Digital Wallet",
      ach: "ACH Transfer",
      wire: "Wire Transfer",
    },
    overview: {
      grossVolume: "Gross Volume",
      activeTransactions: count => `${count} active transactions`,
      paid: "Paid",
      settledPayments: count => `${count} settled payments`,
      processing: "Processing",
      pendingSettlement: count => `${count} pending settlement`,
      approvalRate: "Approval Rate",
      failedSummary: (count, amount) => `${count} failed (${amount})`,
      dailyRevenueTrend: "Daily Revenue Trend",
      totalTransactionsInPeriod: count =>
        `${count} total transactions in selected period`,
      paymentMethodBreakdown: "Payment Method Breakdown",
      paymentBreakdownSubtitle:
        "Share of gross volume (excludes failed payments)",
      noPaymentBreakdownTitle: "No payment breakdown available",
      noPaymentBreakdownDesc:
        "Adjust the date range to see payment method distribution.",
      transactionsCount: count => `${count} transactions`,
      percentOfVolume: share => `${share}% of volume`,
      noChartActivityTitle: "No revenue activity in this range",
      noChartActivityDesc:
        "Try selecting a wider date range or one of the monthly presets above.",
      loadErrorTitle: "Unable to load revenue data",
      tryAgain: "Try again",
    },
    sales: {
      searchLabel: "Search",
      searchPlaceholder: "Customer, email, plan, or ID...",
      statusLabel: "Status",
      allStatuses: "All statuses",
      paymentLabel: "Payment",
      allMethods: "All methods",
      sortLabel: "Sort by",
      sortNewest: "Newest first",
      sortOldest: "Oldest first",
      sortAmountDesc: "Amount: High to Low",
      sortAmountAsc: "Amount: Low to High",
      sortCustomerAsc: "Customer: A–Z",
      exportCsv: "Export CSV",
      zeroTransactions: "0 transactions",
      showingRange: (from, to, total) =>
        `Showing ${from}–${to} of ${total} transactions`,
      clearFilters: "Clear filters",
      noMatchingTitle: "No matching transactions",
      noMatchingDesc:
        "Try broadening your search or clearing one of the active filters.",
      noInDateRangeTitle: "No transactions in this date range",
      noInDateRangeDesc:
        "Select another date range or month preset above to view transactions.",
      colId: "ID",
      colCustomer: "Customer",
      colDate: "Date",
      colMethod: "Method",
      colStatus: "Status",
      colAmount: "Amount",
      pageOf: (current, total) => `Page ${current} of ${total}`,
      previous: "Previous",
      next: "Next",
      loadErrorTitle: "Unable to load transactions",
      tryAgain: "Try again",
    },
    receipt: {
      backToSales: "Back to Sales",
      printReceipt: "Print Receipt",
      baseUsd: formattedUsd => `Base: ${formattedUsd} USD`,
      progressAriaLabel: "Payment progress",
      stepCreated: "Created",
      stepAuthorized: "Authorized",
      stepVerified: "Verified",
      stepIssuerRejected: "Issuer rejected",
      stepSettled: "Settled",
      stepSettling: "Settling",
      stepDeclined: "Declined",
      stepFundsCaptured: "Funds captured",
      stepInProgress: "In progress",
      stepPaymentFailed: "Payment failed",
      transactionId: "Transaction ID",
      copyId: "Copy ID",
      copied: "Copied",
      plan: "Product / Plan",
      timestamp: "Timestamp",
      paymentMethod: "Payment Method",
      installments: "Installments",
      singlePayment: "Single payment",
      installmentsOf: (count, each) => `${count}x of ${each}`,
      notFoundTitle: "Transaction not found",
      notFoundDesc: id => `We couldn't find a transaction with ID "${id}".`,
      loadErrorTitle: "Unable to load transaction",
      tryAgain: "Try again",
    },
    settings: {
      appearanceTitle: "Appearance",
      appearanceDesc:
        "Choose your preferred color theme. Saved automatically in your browser.",
      darkMode: "Dark Mode",
      lightMode: "Light Mode",
      languageTitle: "Language",
      languageDesc:
        "Switch interface copy and date formatting between English and Brazilian Portuguese.",
      english: "English (US)",
      portuguese: "Português (BR)",
      currencyTitle: "Display Currency",
      currencyDesc:
        "Transactions are stored in USD and converted on the fly when viewing in BRL.",
      usdOption: "USD ($) — US Dollar",
      brlOption: "BRL (R$) — Brazilian Real",
      liveFxTitle: "Live Exchange Rates",
      liveFxHint:
        "Fetch daily USD → BRL reference rates from the Frankfurter API with automatic offline fallback.",
      activeRate: "Active rate:",
      liveEcbRate: date => `Live ECB rate${date ? ` · ${date}` : ""}`,
      updating: "Updating...",
      offlineFallbackRate: "Offline fallback rate",
      refreshRate: "Refresh rate",
      resetDefaults: "Reset to Defaults",
    },
    notFound: {
      title: "We couldn't find that page",
      description:
        "The route you tried to open doesn't exist. Head back to the dashboard overview to continue exploring.",
      backToOverview: "Back to Overview",
    },
  },
  "pt-BR": {
    nav: {
      overview: "Resumo",
      sales: "Vendas",
      settings: "Configurações",
      theme: "Tema",
      dark: "Escuro",
      light: "Claro",
      language: "Idioma",
      switchThemeTo: next =>
        `Alternar para modo ${next === "dark" ? "escuro" : "claro"}`,
      switchLanguage: "Alternar idioma para inglês",
    },
    routes: {
      overviewTitle: "Resumo",
      overviewSubtitle:
        "Desempenho de receita, tendências diárias e mix de pagamentos",
      salesTitle: "Vendas",
      salesSubtitle: "Pesquise, filtre, ordene e exporte transações de clientes",
      saleDetailTitle: "Detalhes da Transação",
      saleDetailSubtitle: "Comprovante individual e metadados de liquidação",
      settingsTitle: "Configurações",
      settingsSubtitle: "Aparência, idioma, moeda de exibição e câmbio ao vivo",
      notFoundTitle: "Página não encontrada",
      notFoundSubtitle: "A rota solicitada não existe",
    },
    dateRange: {
      startDate: "Data inicial",
      endDate: "Data final",
      ariaLabel: "Filtro de período",
      presetsAriaLabel: "Atalhos de meses",
    },
    status: {
      paid: "Pago",
      processing: "Processando",
      failed: "Falhou",
    },
    paymentMethods: {
      card: "Cartão de Crédito",
      wallet: "Carteira Digital",
      ach: "Transferência ACH",
      wire: "Transferência Bancária",
    },
    overview: {
      grossVolume: "Volume Bruto",
      activeTransactions: count => `${count} transações ativas`,
      paid: "Recebido",
      settledPayments: count => `${count} pagamentos liquidados`,
      processing: "Processando",
      pendingSettlement: count => `${count} aguardando liquidação`,
      approvalRate: "Taxa de Aprovação",
      failedSummary: (count, amount) => `${count} falharam (${amount})`,
      dailyRevenueTrend: "Receita Diária",
      totalTransactionsInPeriod: count =>
        `${count} transações no período selecionado`,
      paymentMethodBreakdown: "Distribuição por Método de Pagamento",
      paymentBreakdownSubtitle:
        "Participação no volume bruto (exclui pagamentos com falha)",
      noPaymentBreakdownTitle: "Nenhuma distribuição disponível",
      noPaymentBreakdownDesc:
        "Ajuste o período para visualizar a distribuição por método de pagamento.",
      transactionsCount: count => `${count} transações`,
      percentOfVolume: share => `${share}% do volume`,
      noChartActivityTitle: "Sem movimentação neste período",
      noChartActivityDesc:
        "Tente selecionar um intervalo maior ou um dos meses acima.",
      loadErrorTitle: "Não foi possível carregar os dados de receita",
      tryAgain: "Tentar novamente",
    },
    sales: {
      searchLabel: "Buscar",
      searchPlaceholder: "Cliente, e-mail, plano ou ID...",
      statusLabel: "Status",
      allStatuses: "Todos os status",
      paymentLabel: "Pagamento",
      allMethods: "Todos os métodos",
      sortLabel: "Ordenar por",
      sortNewest: "Mais recentes",
      sortOldest: "Mais antigos",
      sortAmountDesc: "Valor: Maior para menor",
      sortAmountAsc: "Valor: Menor para maior",
      sortCustomerAsc: "Cliente: A–Z",
      exportCsv: "Exportar CSV",
      zeroTransactions: "0 transações",
      showingRange: (from, to, total) =>
        `Exibindo ${from}–${to} de ${total} transações`,
      clearFilters: "Limpar filtros",
      noMatchingTitle: "Nenhuma transação encontrada",
      noMatchingDesc:
        "Tente ampliar sua busca ou limpar um dos filtros ativos.",
      noInDateRangeTitle: "Sem transações neste período",
      noInDateRangeDesc:
        "Selecione outro intervalo de datas ou um dos meses acima.",
      colId: "ID",
      colCustomer: "Cliente",
      colDate: "Data",
      colMethod: "Método",
      colStatus: "Status",
      colAmount: "Valor",
      pageOf: (current, total) => `Página ${current} de ${total}`,
      previous: "Anterior",
      next: "Próxima",
      loadErrorTitle: "Não foi possível carregar as transações",
      tryAgain: "Tentar novamente",
    },
    receipt: {
      backToSales: "Voltar para Vendas",
      printReceipt: "Imprimir Comprovante",
      baseUsd: formattedUsd => `Base: ${formattedUsd} USD`,
      progressAriaLabel: "Progresso do pagamento",
      stepCreated: "Criada",
      stepAuthorized: "Autorizada",
      stepVerified: "Verificada",
      stepIssuerRejected: "Recusada pelo emissor",
      stepSettled: "Liquidada",
      stepSettling: "Liquidando",
      stepDeclined: "Recusada",
      stepFundsCaptured: "Valor capturado",
      stepInProgress: "Em andamento",
      stepPaymentFailed: "Falha no pagamento",
      transactionId: "ID da Transação",
      copyId: "Copiar ID",
      copied: "Copiado",
      plan: "Produto / Plano",
      timestamp: "Data e Hora",
      paymentMethod: "Método de Pagamento",
      installments: "Parcelamento",
      singlePayment: "Pagamento à vista",
      installmentsOf: (count, each) => `${count}x de ${each}`,
      notFoundTitle: "Transação não encontrada",
      notFoundDesc: id =>
        `Não encontramos nenhuma transação com o ID "${id}".`,
      loadErrorTitle: "Não foi possível carregar a transação",
      tryAgain: "Tentar novamente",
    },
    settings: {
      appearanceTitle: "Aparência",
      appearanceDesc:
        "Escolha seu tema de cores preferido. Salvo automaticamente no navegador.",
      darkMode: "Modo Escuro",
      lightMode: "Modo Claro",
      languageTitle: "Idioma",
      languageDesc:
        "Alterne os textos da interface e o formato de datas entre inglês e português brasileiro.",
      english: "English (US)",
      portuguese: "Português (BR)",
      currencyTitle: "Moeda de Exibição",
      currencyDesc:
        "As transações são armazenadas em USD e convertidas em tempo real ao exibir em BRL.",
      usdOption: "USD ($) — Dólar Americano",
      brlOption: "BRL (R$) — Real Brasileiro",
      liveFxTitle: "Câmbio em Tempo Real",
      liveFxHint:
        "Busca a cotação diária USD → BRL na API Frankfurter com fallback automático offline.",
      activeRate: "Taxa ativa:",
      liveEcbRate: date => `Cotação ECB ao vivo${date ? ` · ${date}` : ""}`,
      updating: "Atualizando...",
      offlineFallbackRate: "Taxa fallback offline",
      refreshRate: "Atualizar taxa",
      resetDefaults: "Restaurar Padrões",
    },
    notFound: {
      title: "Não encontramos esta página",
      description:
        "A rota que você tentou acessar não existe. Volte para o resumo do painel para continuar.",
      backToOverview: "Voltar para o Resumo",
    },
  },
};
