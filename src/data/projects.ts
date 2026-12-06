export interface KpiMetric {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
}

export interface ChartBar {
  label: string;
  value: number;
  displayValue: string;
  accent?: boolean;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  summary: string;
  isDummy: boolean;
  year: string;
  role: string;
  objective: {
    context: string;
    questions: string[];
  };
  datasetAndTools: {
    datasetSource: string;
    recordCount: string;
    tools: string[];
  };
  dataPreparation: string[];
  preview: {
    chartTitle: string;
    chartSubtitle: string;
    kpis: KpiMetric[];
    bars: ChartBar[];
  };
  insightsAndRecommendations: {
    insights: string[];
    recommendations: string[];
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'covid-19-public-sentiment-analysis',
    title: 'COVID-19 Vaccination Public Sentiment Analysis',
    category: 'Undergraduate Thesis · NLP & ML',
    tags: ['Python', 'NLP', 'Machine Learning'],
    summary:
      'Comparative sentiment classification using Linear SVM (72.5% accuracy) and Gaussian Naïve Bayes (65.0% accuracy) on 1,000 Indonesian tweets.',
    isDummy: false,
    year: '2023',
    role: 'Researcher & Data Analyst',
    objective: {
      context:
        'The rollout of COVID-19 vaccines in Indonesia sparked widespread public debate on Twitter. This undergraduate thesis (UIN Syarif Hidayatullah Jakarta, 2023) compared Support Vector Machine (SVM) and Naïve Bayes to determine which classifier more accurately categorizes Indonesian-language public sentiment toward COVID-19 vaccination.',
      questions: [
        'How can noisy Indonesian tweet data be cleaned, normalized, and labeled at scale without manual annotation?',
        'Between Linear SVM and Gaussian Naïve Bayes with TF-IDF features, which model achieves higher accuracy on 1,000 vaccination tweets?',
        'How do precision, recall, and F1-score differ across positive and negative sentiment classes?',
      ],
    },
    datasetAndTools: {
      datasetSource: 'Indonesian Twitter API Crawl ("vaksinasi OR vaksin", lang="id")',
      recordCount: '1,000 tweets (800 train / 200 test)',
      tools: [
        'Python',
        'Tweepy',
        'Pandas & NumPy',
        'Sastrawi & NLTK',
        'VADER + InSet Lexicon',
        'Scikit-Learn (TF-IDF, SVC, GaussianNB)',
      ],
    },
    dataPreparation: [
      'Crawled 1,000 Indonesian tweets via Twitter API using Tweepy, filtering out retweets and replies, and retained id and text.',
      'Cleaned text by removing emojis, unicode symbols, URLs, hashtags (#), mentions (@), punctuation, and numbers, followed by case folding.',
      'Removed Indonesian stopwords using NLTK and Sastrawi StopWordRemoverFactory.',
      'Labeled sentiment into Positif (97 test) and Negatif (103 test) using VADER augmented with the InSet Indonesian lexicon (positive.tsv & negative.tsv), then vectorized with TF-IDF and split 80:20 (random_state=0).',
    ],
    preview: {
      chartTitle: 'Model Evaluation Comparison (200-Tweet Test Set)',
      chartSubtitle: 'Linear SVM (72.5% Accuracy) vs. Gaussian Naïve Bayes (65.0% Accuracy)',
      kpis: [
        { label: 'SVM Accuracy', value: '72.5%', delta: '+7.5% vs NB', positive: true },
        { label: 'Naïve Bayes Accuracy', value: '65.0%', delta: 'Baseline', positive: true },
        { label: 'SVM Macro F1', value: '0.72', delta: '145 / 200 Correct', positive: true },
        { label: 'Dataset Size', value: '1,000', delta: '80:20 Split', positive: true },
      ],
      bars: [
        { label: 'SVM Accuracy', value: 72.5, displayValue: '72.5%', accent: true },
        { label: 'SVM Pos Precision', value: 79.0, displayValue: '79.0%', accent: true },
        { label: 'SVM Neg Recall', value: 85.0, displayValue: '85.0%', accent: true },
        { label: 'NB Accuracy', value: 65.0, displayValue: '65.0%', accent: false },
        { label: 'NB Pos Precision', value: 65.0, displayValue: '65.0%', accent: false },
        { label: 'NB Neg Recall', value: 68.0, displayValue: '68.0%', accent: false },
      ],
    },
    insightsAndRecommendations: {
      insights: [
        'Linear SVM outperformed Gaussian Naïve Bayes on the 200-tweet test set with 72.5% accuracy (145/200) vs. 65.0% (130/200).',
        'SVM achieved strong precision on Positif tweets (0.79) and high recall on Negatif tweets (0.85), yielding a 0.72 macro F1-score.',
        'Combining VADER with the InSet Indonesian lexicon enabled automated polarity labeling without manual annotation.',
      ],
      recommendations: [
        'Expand the crawled dataset beyond 1,000 tweets to improve generalization on rare slang and regional terms.',
        'Compare Linear SVM against ensemble or transformer baselines (e.g., IndoBERT) for informal Indonesian social text.',
        'Refine slang normalization and negation handling during preprocessing to reduce false positives in lexicon labeling.',
      ],
    },
  },
  {
    slug: 'retail-sales-profit-performance-dashboard',
    title: 'Retail Sales & Profit Performance Dashboard',
    category: 'Business Intelligence · Power BI',
    tags: ['Power BI', 'DAX', 'SQL'],
    summary:
      'Dummy placeholder project tracking regional revenue, profit margins, and top-performing product categories.',
    isDummy: true,
    year: '2025',
    role: 'Data Analyst',
    objective: {
      context:
        'Retail leadership needed a single executive view to monitor regional revenue, discount leakage, and category-level profitability across quarterly sales cycles.',
      questions: [
        'Which regions and product categories drive the highest revenue and net profit margin?',
        'Where are excessive discounts eroding profit margins despite high order volume?',
        'How does month-over-month sales performance compare against quarterly targets?',
      ],
    },
    datasetAndTools: {
      datasetSource: 'Sample Superstore Retail Transactions (Dummy Dataset)',
      recordCount: '9,994 order line items',
      tools: ['Microsoft Power BI', 'DAX', 'SQL', 'Power Query'],
    },
    dataPreparation: [
      'Queried and joined Orders, Returns, and Regional Manager tables using SQL.',
      'Standardized date hierarchies and built a dedicated Calendar dimension table for time-intelligence DAX.',
      'Created calculated measures for Total Revenue, Net Profit, Profit Margin %, and YoY Growth.',
      'Flagged returned orders to prevent overstated net sales figures.',
    ],
    preview: {
      chartTitle: 'Regional Revenue & Margin Breakdown',
      chartSubtitle: 'Sample Power BI KPI & Category Performance View',
      kpis: [
        { label: 'Total Revenue', value: '$2.30M', delta: '+12.4% YoY', positive: true },
        { label: 'Net Profit', value: '$286.4K', delta: '+8.1% YoY', positive: true },
        { label: 'Profit Margin', value: '12.5%', delta: '-0.4% vs Target', positive: false },
        { label: 'Total Orders', value: '5,009', delta: '+6.8% YoY', positive: true },
      ],
      bars: [
        { label: 'Technology', value: 84, displayValue: '$836K', accent: true },
        { label: 'Furniture', value: 74, displayValue: '$742K', accent: false },
        { label: 'Office Supplies', value: 72, displayValue: '$719K', accent: false },
        { label: 'West Region', value: 73, displayValue: '$725K', accent: true },
        { label: 'East Region', value: 68, displayValue: '$679K', accent: false },
        { label: 'Central Region', value: 50, displayValue: '$501K', accent: false },
      ],
    },
    insightsAndRecommendations: {
      insights: [
        'Technology generated the highest revenue ($836K) and strongest profit margin among all categories.',
        'Furniture showed high sales volume but compressed margins due to steep discounting in the Central region.',
        'Q4 consistently accounted for over 32% of annual revenue, driven by seasonal corporate purchasing.',
      ],
      recommendations: [
        'Cap discretionary discounts on Furniture items above 15% to protect category profitability.',
        'Reallocate Q4 marketing budget toward high-margin Technology bundles in West and East regions.',
        'Set automated Power BI alerts when regional weekly margin drops below 10%.',
      ],
    },
  },
  {
    slug: 'ecommerce-customer-retention-cohort-analysis',
    title: 'E-Commerce Customer Retention & Cohort Analysis',
    category: 'Customer Analytics · Tableau',
    tags: ['Tableau', 'Data Viz', 'EDA'],
    summary:
      'Dummy placeholder project analyzing customer churn trends, repeat purchase rates, and seasonal order volume.',
    isDummy: true,
    year: '2025',
    role: 'Data Analyst',
    objective: {
      context:
        'An online retail team noticed strong first-time customer acquisition but wanted to understand why repeat purchase rates dropped after the first 60 days.',
      questions: [
        'What percentage of first-time buyers return for a second purchase within 30, 60, and 90 days?',
        'Which acquisition cohorts retain best over a 6-month window?',
        'How does average order value (AOV) differ between one-time buyers and repeat customers?',
      ],
    },
    datasetAndTools: {
      datasetSource: 'Sample E-Commerce Order & Customer Logs (Dummy Dataset)',
      recordCount: '24,500+ customer orders',
      tools: ['Tableau', 'Python (Pandas)', 'SQL', 'EDA'],
    },
    dataPreparation: [
      'Assigned each customer to an acquisition cohort based on their first completed order month.',
      'Calculated months-since-first-purchase for every subsequent transaction using SQL window functions.',
      'Filtered out cancelled and test orders to ensure clean retention percentages.',
      'Built a cohort retention matrix and customer lifetime value (LTV) summary in Tableau.',
    ],
    preview: {
      chartTitle: '6-Month Cohort Retention Curve',
      chartSubtitle: 'Sample Tableau Retention & Repeat Purchase View',
      kpis: [
        { label: 'Repeat Rate', value: '28.4%', delta: '+3.1% QoQ', positive: true },
        { label: 'Avg Order Value', value: '$64.20', delta: '+$4.80 Repeat', positive: true },
        { label: '90-Day Churn', value: '61.5%', delta: 'Needs Focus', positive: false },
        { label: 'Active Customers', value: '8,410', delta: '+14.2% YoY', positive: true },
      ],
      bars: [
        { label: 'Month 0', value: 100, displayValue: '100%', accent: true },
        { label: 'Month 1', value: 38, displayValue: '38%', accent: true },
        { label: 'Month 2', value: 29, displayValue: '29%', accent: false },
        { label: 'Month 3', value: 24, displayValue: '24%', accent: false },
        { label: 'Month 4', value: 21, displayValue: '21%', accent: false },
        { label: 'Month 5', value: 19, displayValue: '19%', accent: false },
      ],
    },
    insightsAndRecommendations: {
      insights: [
        'The steepest drop-off occurs between Month 0 and Month 1 (62% churn), making the first 30 days critical.',
        'Repeat customers spend 22% more per order on average than first-time buyers.',
        'Cohorts acquired during seasonal promotions had lower 90-day retention than organic cohorts.',
      ],
      recommendations: [
        'Launch an automated post-purchase email sequence at Day 14 and Day 30 with personalized product recommendations.',
        'Introduce a second-order incentive (free shipping or loyalty points) within the first 45 days.',
        'Track cohort retention monthly in Tableau to measure the impact of retention campaigns.',
      ],
    },
  },
  {
    slug: 'supply-chain-inventory-kpi-tracker',
    title: 'Supply Chain & Inventory KPI Tracker',
    category: 'Operations Analytics · Excel',
    tags: ['Excel', 'Power Query', 'Pivot Tables'],
    summary:
      'Dummy placeholder project monitoring stock turnover, supplier lead times, and fulfillment bottlenecks.',
    isDummy: true,
    year: '2025',
    role: 'Data Analyst',
    objective: {
      context:
        'Operations teams relied on scattered spreadsheets to track warehouse stock levels and supplier deliveries, leading to occasional stockouts on fast-moving SKUs.',
      questions: [
        'Which SKUs are at immediate risk of stockout based on current days-of-inventory?',
        'Which suppliers consistently exceed their contracted delivery lead times?',
        'How can warehouse teams standardize reorder triggers using automated Excel reporting?',
      ],
    },
    datasetAndTools: {
      datasetSource: 'Sample Warehouse & Supplier Fulfillment Logs (Dummy Dataset)',
      recordCount: '4,200 SKU & shipment records',
      tools: ['Microsoft Excel', 'Power Query', 'Pivot Tables', 'XLOOKUP'],
    },
    dataPreparation: [
      'Automated CSV ingestion and cleaning from three warehouse exports using Power Query.',
      'Used XLOOKUP to map SKU categories, unit costs, and supplier SLA targets into a unified table.',
      'Built dynamic Pivot Tables and conditional formatting rules to highlight low-stock SKUs.',
      'Created an interactive slicer-driven KPI summary for weekly operations standups.',
    ],
    preview: {
      chartTitle: 'Supplier On-Time Delivery & Stock Health',
      chartSubtitle: 'Sample Excel Operations & Inventory KPI View',
      kpis: [
        { label: 'On-Time Delivery', value: '91.6%', delta: '+2.3% MoM', positive: true },
        { label: 'Stock Turnover', value: '6.4x', delta: 'Healthy', positive: true },
        { label: 'Avg Lead Time', value: '5.2 Days', delta: '-0.6 Days', positive: true },
        { label: 'Low-Stock SKUs', value: '18', delta: 'Action Needed', positive: false },
      ],
      bars: [
        { label: 'Supplier A', value: 96, displayValue: '96%', accent: true },
        { label: 'Supplier B', value: 93, displayValue: '93%', accent: true },
        { label: 'Supplier C', value: 89, displayValue: '89%', accent: false },
        { label: 'Supplier D', value: 82, displayValue: '82%', accent: false },
        { label: 'SKU Fill Rate', value: 94, displayValue: '94%', accent: true },
        { label: 'Order Accuracy', value: 98, displayValue: '98%', accent: true },
      ],
    },
    insightsAndRecommendations: {
      insights: [
        'Supplier D accounted for 48% of all late deliveries, averaging 2.4 days over SLA.',
        '18 fast-moving SKUs fell below their 7-day safety stock threshold during peak weeks.',
        'Automating the weekly report with Power Query reduced manual spreadsheet prep from 3 hours to 5 minutes.',
      ],
      recommendations: [
        'Shift 20% of safety-critical SKU volume from Supplier D to Supplier A.',
        'Implement automated reorder-point flags in Excel when Days of Inventory drops below 10 days.',
        'Review supplier SLA scorecards monthly with procurement.',
      ],
    },
  },
];

export const CORE_SKILLS = [
  'SQL',
  'Python (Pandas, NumPy, Scikit-Learn)',
  'Microsoft Power BI',
  'Tableau',
  'Microsoft Excel (Pivot Tables, XLOOKUP, Power Query)',
  'Data Cleaning',
  'Exploratory Data Analysis (EDA)',
  'Statistical Analysis',
];
