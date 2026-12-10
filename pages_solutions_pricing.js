const fs = require('fs');
const { wrapPage } = require('./build_site');

console.log('Building Solutions, Pricing, and Enterprise Pages...');

const DEMO_URL = 'demo.html';

// ==========================================
// 4. SOLUTIONS.HTML (Solutions)
// ==========================================
// Note: "International Business" is removed from Solutions per requirement.
const solutionsBody = `
  <!-- Hero Section -->
  <section class="page-hero">
    <div class="container text-left" style="max-width:900px;margin:0 auto;text-align:center;">
      <div class="eyebrow"><span class="dot"></span> PURPOSE-BUILT COMMERCE SOLUTIONS</div>
      <h1 style="font-size:clamp(32px,4vw,50px);line-height:1.1;letter-spacing:-2px;margin:16px 0 14px;font-weight:850;color:var(--navy);">
        Conversational Commerce <br><em class="text-green" style="font-style:normal;">Tailored to How You Sell.</em>
      </h1>
      <p style="font-size:16px;line-height:1.65;color:var(--slate);max-width:680px;margin:0 auto 24px;">
        Whether you are a fast-growing D2C brand, a high-volume B2B wholesaler, a multi-outlet retailer, or an enterprise scale merchant, WatsBuy adapts to your sales model.
      </p>
      
      <!-- Anchor Navigation Bar (No International Business) -->
      <div class="solution-tabs-bar" style="justify-content:center;flex-wrap:wrap;">
        <a class="solution-tab-btn" href="#retail">Retail &amp; D2C</a>
        <a class="solution-tab-btn" href="#wholesale">Wholesalers &amp; Distributors</a>
        <a class="solution-tab-btn" href="#multi-store">Multi-Store Businesses</a>
        <a class="solution-tab-btn" href="#smb">Growing SMBs</a>
        <a class="solution-tab-btn" href="#enterprise">Enterprise Scale</a>
      </div>
    </div>
  </section>

  <!-- Section 1: Retail & D2C (#retail) -->
  <section class="section" id="retail">
    <div class="container">
      <div style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:36px;align-items:center;">
        <div>
          <span class="section-kicker">Direct to Consumer</span>
          <h2 style="font-size:30px;letter-spacing:-1px;margin:0 0 10px;color:var(--navy);font-weight:850;">
            Retail &amp; D2C Brands.
          </h2>
          <div style="font-size:17px;font-weight:750;color:var(--green);margin-bottom:12px;">
            Turn Product Discovery into Purchases. All on WhatsApp.
          </div>
          <p style="font-size:14.5px;color:var(--slate);line-height:1.65;margin-bottom:18px;">
            Transform the way customers shop for fashion, beauty, electronics, food, and lifestyle products. Connect social media campaigns, product discovery, checkout, and customer support through one WhatsApp number—reducing dependence on traditional website visits.
          </p>
          <ul style="padding-left:18px;margin:0 0 16px;font-size:13.5px;color:var(--slate);line-height:1.7;">
            <li><strong>Interactive Product Showcase:</strong> Display collections, new arrivals, product variants, pricing, and special offers through rich WhatsApp catalogues and interactive product cards.</li>
            <li><strong>Seamless Shopping &amp; Checkout:</strong> Enable customers to browse products, select variants, confirm orders, and complete purchases through integrated WhatsApp shopping workflows.</li>
            <li><strong>Smart Retargeting &amp; Cart Recovery:</strong> Re-engage potential buyers with abandoned-cart reminders, personalized offers, and targeted promotional broadcasts using Meta-approved templates.</li>
            <li><strong>Social Media to WhatsApp Commerce:</strong> Convert Facebook and Instagram ad engagement into direct WhatsApp shopping conversations, connecting customer interest with product discovery and order placement.</li>
          </ul>
          <div style="font-weight:750;color:var(--navy);font-size:13.5px;margin-bottom:8px;">
            One WhatsApp Number. From First Discovery to Repeat Purchase.
          </div>
          <p style="font-size:11.5px;color:var(--slate);line-height:1.5;margin:0;">
            <em>Subject to Meta WhatsApp message template guidelines, business policy approvals, and payment gateway availability.</em>
          </p>
        </div>
        <div style="background:var(--grey-bg);border:1px solid var(--line);border-radius:18px;padding:24px;">
          <div style="font-weight:800;font-size:13.5px;margin-bottom:14px;display:flex;align-items:center;gap:8px;">
            <span>🛍️</span> <span>Conversational D2C Commerce Flow</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;">
              <strong style="color:var(--navy);font-size:13px;display:block;">1. Discovery &amp; Social Ads</strong>
              <span style="font-size:12px;color:var(--slate);">Click-to-WhatsApp ads route Instagram/FB shoppers directly into product cards.</span>
            </div>
            <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;">
              <strong style="color:var(--navy);font-size:13px;display:block;">2. In-Chat Catalogues</strong>
              <span style="font-size:12px;color:var(--slate);">Shoppers view collections, variants, and real-time inventory without leaving chat.</span>
            </div>
            <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;">
              <strong style="color:var(--navy);font-size:13px;display:block;">3. WhatsApp Flows Checkout</strong>
              <span style="font-size:12px;color:var(--slate);">Native 2-tap in-chat cart review, address confirmation, and instant payment settlement.</span>
            </div>
            <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;">
              <strong style="color:var(--navy);font-size:13px;display:block;">4. Order Tracking &amp; Retention</strong>
              <span style="font-size:12px;color:var(--slate);">Automated dispatch updates, customer care, and personalized replenishment nudges.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Retail & D2C Actions -->
      <div style="display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-top:28px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="contact.html#enquiry">Get Started</a>
        <a class="btn btn-outline" href="trial.html?interest=Retail" onclick="openTrialModal('Retail &amp; D2C Brands', event)">7 Day Free Trial</a>
      </div>
    </div>
  </section>

  <!-- Section 2: Wholesalers & Distributors (#wholesale) -->
  <section class="section section-soft" id="wholesale">
    <div class="container">
      <div class="section-head" style="margin-bottom:28px;">
        <span class="section-kicker">B2B WHOLESALE COMMERCE</span>
        <h2>Wholesalers &amp; Distributors.</h2>
        <div style="font-size:18px;font-weight:750;color:var(--green);margin:6px 0 10px;">
          Simplify Bulk Ordering. Strengthen Dealer Relationships. All on WhatsApp.
        </div>
        <p style="max-width:760px;margin:0 auto;">
          Transform traditional wholesale ordering into a seamless digital experience. Enable dealers, retailers, distributors, and commercial buyers to browse product catalogues, place bulk orders, access special pricing, and track purchases—all through one WhatsApp number.
        </p>
      </div>

      <!-- B2B Wholesale Workflow -->
      <div style="margin-bottom:32px;">
        <h3 style="font-size:18px;color:var(--navy);margin:0 0 14px;display:flex;align-items:center;gap:8px;">
          <span>📋</span> B2B Wholesale Workflow
        </h3>
        <div class="cards-grid-4">
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;">
            <div class="flow-num-badge" style="margin:0 0 10px 0;">01</div>
            <h4 style="font-size:14px;margin:0 0 6px;color:var(--navy);">Dealer-Specific Pricing</h4>
            <p style="font-size:12px;color:var(--slate);line-height:1.5;margin:0;">Offer customized product catalogues, wholesale rates, and volume-based pricing for different dealer categories.</p>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;">
            <div class="flow-num-badge" style="margin:0 0 10px 0;">02</div>
            <h4 style="font-size:14px;margin:0 0 6px;color:var(--navy);">Quick Reordering</h4>
            <p style="font-size:12px;color:var(--slate);line-height:1.5;margin:0;">Allow returning buyers to access previous orders and conveniently reorder frequently purchased products through WhatsApp.</p>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;">
            <div class="flow-num-badge" style="margin:0 0 10px 0;">03</div>
            <h4 style="font-size:14px;margin:0 0 6px;color:var(--navy);">Bulk Product Selection</h4>
            <p style="font-size:12px;color:var(--slate);line-height:1.5;margin:0;">Simplify multi-product ordering with interactive catalogues, product variants, quantity selection, and streamlined order confirmation.</p>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;">
            <div class="flow-num-badge" style="margin:0 0 10px 0;">04</div>
            <h4 style="font-size:14px;margin:0 0 6px;color:var(--navy);">Order &amp; Payment Updates</h4>
            <p style="font-size:12px;color:var(--slate);line-height:1.5;margin:0;">Share order confirmations, invoices, payment details, and fulfilment notifications directly through WhatsApp.</p>
          </div>
        </div>
      </div>

      <!-- Key Platform Capabilities -->
      <div>
        <h3 style="font-size:18px;color:var(--navy);margin:0 0 14px;display:flex;align-items:center;gap:8px;">
          <span>⚙️</span> Key Platform Capabilities
        </h3>
        <div class="cards-grid-4">
          <div class="feature-box">
            <div class="box-icon">📦</div>
            <h3>Wholesale Catalogue &amp; Bulk Ordering</h3>
            <p>Showcase products, variants, wholesale pricing, and available quantities through an organized WhatsApp storefront.</p>
          </div>
          <div class="feature-box">
            <div class="box-icon">🏷️</div>
            <h3>Unified Wholesale Pricing</h3>
            <p>Offer dealers, retailers, and bulk buyers a standardized product catalogue with transparent, consistent pricing across all customers.</p>
          </div>
          <div class="feature-box">
            <div class="box-icon">🔔</div>
            <h3>Order Management &amp; Notifications</h3>
            <p>Centralize incoming wholesale orders, track fulfilment, and keep buyers informed through automated WhatsApp updates.</p>
          </div>
          <div class="feature-box">
            <div class="box-icon">📢</div>
            <h3>Broadcasting &amp; Dealer Engagement</h3>
            <p>Announce new stock arrivals, wholesale offers, seasonal promotions, and product updates through targeted Meta-approved WhatsApp broadcasts.</p>
          </div>
        </div>
      </div>

      <div style="text-align:center;margin-top:24px;">
        <div style="font-weight:800;color:var(--navy);font-size:15px;margin-bottom:4px;">
          One WhatsApp Number. Every Dealer. Every Order.
        </div>
        <p style="font-size:13px;color:var(--slate);margin:0;">
          Make wholesale purchasing faster, simpler, and more accessible with WatsBuy.
        </p>
        <p style="font-size:11.5px;color:var(--slate);line-height:1.5;margin:8px 0 0;">
          <em>Subject to Meta broadcast template approvals, ERP integration availability, and commercial credit verification terms.</em>
        </p>
      </div>

      <!-- Wholesalers & Distributors Actions -->
      <div style="display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-top:28px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="contact.html#enquiry">Get Started</a>
        <a class="btn btn-outline" href="trial.html?interest=Wholesale" onclick="openTrialModal('Wholesalers &amp; Distributors', event)">7 Day Free Trial</a>
      </div>
    </div>
  </section>

  <!-- Section 3: Multi-Store Businesses (#multi-store) -->
  <section class="section" id="multi-store">
    <div class="container">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center;">
        <div>
          <span class="section-kicker">Franchises &amp; Retail Chains</span>
          <h2 style="font-size:30px;letter-spacing:-1px;margin:0 0 14px;color:var(--navy);font-weight:850;">
            Multi-Store &amp; Retail Chains.
          </h2>
          <p style="font-size:14.5px;color:var(--slate);line-height:1.65;margin-bottom:18px;">
            Operate dozens of retail outlets, regional branches, or franchise stores from a single unified WhatsApp brand presence. Intelligent routing assigns each shopper to their closest physical store.
          </p>
          <ul style="padding-left:18px;margin:0 0 20px;font-size:13.5px;color:var(--slate);line-height:1.7;">
            <li><strong>Location-Based Routing:</strong> Customers share their pin or city to route the conversation to the nearest branch.</li>
            <li><strong>Localized Inventory:</strong> Each branch maintains its own live stock availability and local dispatch schedules.</li>
            <li><strong>Click-and-Collect (BOPIS):</strong> Allow shoppers to order on WhatsApp and collect in-store within 30 minutes.</li>
            <li><strong>Centralized HQ Oversight:</strong> Corporate management monitors sales velocity and SLA response across all locations.</li>
          </ul>
        </div>

        <div style="background:var(--grey-bg);border:1px solid var(--line);border-radius:18px;padding:28px;">
          <div style="font-weight:800;font-size:13.5px;margin-bottom:12px;display:flex;align-items:center;gap:8px;">
            <span>🏬</span> <span>Smart Outlet Allocation</span>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>Branch 01 — Downtown Flagship</strong>
              <span style="color:var(--green);font-size:11px;font-weight:800;background:var(--mint);padding:2px 7px;border-radius:10px;">LIVE</span>
            </div>
            <p style="font-size:12px;color:var(--slate);margin:4px 0 0;">Stock: 1,420 SKUs · Auto-routed orders today</p>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>Branch 02 — Westside Mall</strong>
              <span style="color:var(--green);font-size:11px;font-weight:800;background:var(--mint);padding:2px 7px;border-radius:10px;">LIVE</span>
            </div>
            <p style="font-size:12px;color:var(--slate);margin:4px 0 0;">Stock: 980 SKUs · Auto-routed orders today</p>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>Branch 03 — Suburban Hub</strong>
              <span style="color:var(--green);font-size:11px;font-weight:800;background:var(--mint);padding:2px 7px;border-radius:10px;">LIVE</span>
            </div>
            <p style="font-size:12px;color:var(--slate);margin:4px 0 0;">Stock: 740 SKUs · Auto-routed orders today</p>
          </div>
        </div>
      </div>

      <!-- Multi-Store & Retail Chains Actions -->
      <div style="display:flex;justify-content:flex-end;align-items:center;margin-top:28px;">
        <a class="btn btn-primary" href="enterprise.html#enquiry">Connect</a>
      </div>
    </div>
  </section>

  <!-- Section 4: Growing SMBs (#smb) -->
  <section class="section section-soft" id="smb">
    <div class="container">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center;">
        <div style="background:#fff;border:1px solid var(--line);border-radius:18px;padding:28px;">
          <div style="font-weight:800;font-size:13.5px;margin-bottom:12px;display:flex;align-items:center;gap:8px;">
            <span>🚀</span> <span>Turnkey Onboarding in 48 Hours</span>
          </div>
          <p style="font-size:13px;color:var(--slate);line-height:1.6;margin-bottom:14px;">
            Growing businesses don't have months to hire developers, set up complex hosting, or debug plugins. WatsBuy delivers a working digital storefront connected directly to your WhatsApp Business number.
          </p>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="color:var(--green);font-weight:800;">✓</span> No technical or coding experience required
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="color:var(--green);font-weight:800;">✓</span> Upload products via simple Excel or CSV spreadsheet
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="color:var(--green);font-weight:800;">✓</span> Ready-to-use payment integration with UPI and cards
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="color:var(--green);font-weight:800;">✓</span> Free Meta Business API verification assistance
            </div>
          </div>
          <div style="margin-top:16px;border-radius:12px;overflow:hidden;border:1px solid var(--line);">
            <img src="assets/images/merchant-working.jpg" alt="Small business owner managing WhatsApp store orders and catalog updates on a laptop" style="width:100%;max-height:220px;object-fit:cover;display:block;">
          </div>
        </div>

        <div>
          <span class="section-kicker">Fast Launch</span>
          <h2 style="font-size:30px;letter-spacing:-1px;margin:0 0 14px;color:var(--navy);font-weight:850;">
            Growing SMBs.
          </h2>
          <p style="font-size:14.5px;color:var(--slate);line-height:1.65;margin-bottom:18px;">
            Skip the complexity, cost, and high bounce rates of traditional web platforms. Start taking orders and collecting payments in the app where your customers already message you every day.
          </p>
          <ul style="padding-left:18px;margin:0 0 20px;font-size:13.5px;color:var(--slate);line-height:1.7;">
            <li><strong>Zero App Barrier:</strong> Customers never have to install another app or remember another password.</li>
            <li><strong>Automated Instant Replies:</strong> Never leave a customer waiting when they ask about price or availability.</li>
            <li><strong>Low Total Cost of Ownership:</strong> Transparent monthly pricing without surprise plugin fees.</li>
            <li><strong>Rapid Deployment:</strong> Go live quickly with guided onboarding and Meta verification support.</li>
          </ul>
        </div>
      </div>

      <!-- Growing SMBs Actions -->
      <div style="display:flex;justify-content:flex-end;align-items:center;margin-top:28px;">
        <a class="btn btn-primary" href="enterprise.html#enquiry">Connect</a>
      </div>
    </div>
  </section>

  <!-- Section 5: Enterprise Scale (#enterprise) -->
  <section class="section" id="enterprise">
    <div class="container">
      <div class="section-head">
        <span class="section-kicker">High-Throughput Scale</span>
        <h2>Enterprise Scale.</h2>
        <p>For high-volume retail conglomerates, nationwide brands, and institutional distributors requiring dedicated throughput, custom ERP connectors, and 99.95% uptime guarantees.</p>
      </div>

      <div class="cards-grid-3">
        <div class="feature-box">
          <div class="box-icon">⚡</div>
          <h3>High-Throughput Broadcasts</h3>
          <p>Send hundreds of thousands of personalized promotional broadcasts with sub-second delivery and dedicated Meta Cloud API tier limits.</p>
        </div>
        <div class="feature-box">
          <div class="box-icon">🔌</div>
          <h3>Custom ERP Integration</h3>
          <p>Bidirectional live synchronization with SAP, Oracle, Microsoft Dynamics, Tally, Zoho, and custom proprietary enterprise databases.</p>
        </div>
        <div class="feature-box">
          <div class="box-icon">🛡️</div>
          <h3>Dedicated SLA &amp; Support</h3>
          <p>99.95% uptime guarantee, 24/7 incident response desk, dedicated Technical Account Manager (TAM), and quarterly business reviews.</p>
        </div>
      </div>

      <!-- Enterprise Scale Actions -->
      <div style="display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-top:28px;flex-wrap:wrap;">
        <a class="btn btn-outline" href="enterprise.html">Explore Dedicated Enterprise Architecture →</a>
        <a class="btn btn-primary" href="enterprise.html#enquiry">Connect</a>
      </div>
    </div>
  </section>
`;

fs.writeFileSync('solutions.html', wrapPage('Conversational Commerce Solutions — WatsBuy', 'Explore WatsBuy solutions tailored for Retail & D2C, Wholesalers & Distributors, Multi-Store Businesses, Growing SMBs, and Enterprise Scale.', 'solutions', solutionsBody), 'utf8');
console.log('Saved solutions.html');


// ==========================================
// 5. PRICING.HTML (Pricing)
// ==========================================
// Content from references/Global Pricing.jpeg + references/Pricing plans_new Watsbuy.docx
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const pricingPlansRows = [
  ['Monthly subscription', null, null, null, 'Custom quote'],
  ['Dual storefronts', 'Web + WhatsApp', 'Web + WhatsApp', 'Web + WhatsApp', 'Web + WhatsApp'],
  ['Branded online store', 'Included', 'Included', 'Included', 'Included'],
  ['Custom domain connection', 'Included', 'Included', 'Included', 'Included'],
  ['WhatsApp e-commerce storefront', 'Included', 'Included', 'Included', 'Included'],
  ['WhatsApp Business API integration', 'Included', 'Included', 'Included', 'Included'],
  ['Central admin dashboard', 'Included', 'Included', 'Included', 'Included'],
  ['Shared product catalogue across both storefronts', 'Included', 'Included', 'Included', 'Included'],
  ['Manage products, variants and media', 'Included', 'Included', 'Included', 'Included'],
  ['View carts and manage orders across both channels', 'Included', 'Included', 'Included', 'Included'],
  ['Manage return and exchange requests', 'Included', 'Included', 'Included', 'Included'],
  ['Manage storefront branding and settings', 'Included', 'Included', 'Included', 'Included'],
  ['Products', 'Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'],
  ['Variants per product', 'Up to 5', 'Up to 5', 'Up to 5', 'As scoped'],
  ['Orders', 'Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'],
  ['Media storage', '10 GB', '25 GB', '50 GB', 'Custom'],
  ['Additional staff accounts', '0', '5', '15', 'Custom']
];

const featuresByPlanRows = [
  ['Branded web storefront and custom-domain connection', 'Included', 'Included', 'Included', 'Included, with custom design available'],
  ['WhatsApp storefront and Business API onboarding', 'Included', 'Included', 'Included', 'Included, with rollout scoped to requirements'],
  ['Shared catalogue and order dashboard', 'Included', 'Included', 'Included', 'Included, with integration options'],
  ['Bulk product upload, categories and featured products', 'Included', 'Included', 'Included', 'Included'],
  ['WhatsApp Flows checkout, payment gateway integration and COD', 'Included', 'Included', 'Included', 'Custom checkout workflows available'],
  ['Order tracking and automated WhatsApp order updates', 'Included', 'Included', 'Included', 'Custom order workflows available'],
  ['Customer account and complaint management', 'Included', 'Included', 'Included', 'Custom service workflows available'],
  ['Telegram order alerts and storefront SEO', 'Included', 'Included', 'Included', 'Included'],
  ['WhatsApp broadcasts', 'Included', 'Included', 'Included', 'High-volume campaigns scoped to requirements'],
  ['Abandoned-cart recovery', 'Included', 'Included', 'Included', 'Custom recovery and retention workflows'],
  ['Wishlist', 'Included', 'Included', 'Included', 'Custom retention workflows'],
  ['Analytics', 'Advanced sales, customer and campaign analytics, with CSV exports', 'Advanced sales, customer and campaign analytics, with CSV exports', 'Advanced sales, customer and campaign analytics, with CSV exports', 'Custom dashboards and reporting'],
  ['Staff roles and approvals', 'Standard admin access', 'Team access, subject to confirmed limits', 'Staff permissions and approval workflows, subject to availability', 'Custom roles and approvals'],
  ['Support', 'Priority support', 'Priority support', 'Priority support', 'Dedicated support and contracted SLA'],
  ['AI shopping, voice commerce and visual product discovery', 'Paid add-ons', 'Paid add-ons', 'Paid add-ons', 'Custom AI package'],
  ['ERP, CRM and custom integrations', 'Quoted separately', 'Quoted separately', 'Quoted separately', 'Scoped and quoted with the project']
];

const storageAddonsRows = [
  ['+5 GB', 'US$1.99'],
  ['+10 GB', 'US$3.99'],
  ['+25 GB', 'US$6.99'],
  ['+50 GB', 'US$10.99'],
  ['+100 GB', 'US$13.99']
];

const otherAddonsRows = [
  ['AI shopping assistant', 'Custom quote based on features and usage'],
  ['Voice commerce or visual product discovery', 'Custom quote based on integration and usage'],
  ['Custom storefront design', 'One-time project quote'],
  ['Catalogue migration, bulk cleanup or assisted product upload', 'One-time quote based on scope'],
  ['Custom WhatsApp Flows or campaign setup', 'Quote based on workflow complexity'],
  ['ERP, CRM, payment or shipping integrations beyond the standard setup', 'One-time integration quote, with ongoing fees where applicable'],
  ['Meta WhatsApp messaging', 'Billed separately based on usage'],
  ['Payment gateway processing and domain registration', 'Charged separately at the applicable provider rates']
];

function renderPlanKeyValuePanel(panelId, heading, rows, colIndex) {
  const itemsHtml = rows
    .filter(row => row[colIndex] !== null && row[colIndex] !== undefined)
    .map(row => `
                <div class="plan-detail-item">
                  <span class="plan-detail-label">${escapeHtml(row[0])}</span>
                  <span class="plan-detail-value">${escapeHtml(row[colIndex])}</span>
                </div>`).join('');
  return `
              <div class="plan-detail-panel" id="${panelId}" role="region" aria-label="${escapeHtml(heading)}" hidden>
                <div class="plan-detail-heading">${escapeHtml(heading)}</div>
                <div class="plan-detail-list">${itemsHtml}
                </div>
              </div>`;
}

function renderStorageAddonsPanel(panelId) {
  const rowsHtml = storageAddonsRows.map(row => `
                    <tr>
                      <td>${escapeHtml(row[0])}</td>
                      <td>${escapeHtml(row[1])}</td>
                    </tr>`).join('');
  return `
              <div class="plan-detail-panel" id="${panelId}" role="region" aria-label="Storage add-ons" hidden>
                <div class="plan-detail-heading">Storage add-ons</div>
                <p class="plan-detail-note">Storage packs are recurring monthly add-ons and can be purchased on any standard plan.</p>
                <table class="plan-detail-table">
                  <thead>
                    <tr>
                      <th>Extra storage</th>
                      <th>Add-on price/month</th>
                    </tr>
                  </thead>
                  <tbody>${rowsHtml}
                  </tbody>
                </table>
              </div>`;
}

function renderPlanFeatureItem(planKey, planName, sectionKey, sectionTitle, bulletText, panelHtml, showCheck = true) {
  const btnId = `toggle-${planKey}-${sectionKey}`;
  const panelId = `panel-${planKey}-${sectionKey}`;
  const checkHtml = showCheck ? '\n                <span class="check" aria-hidden="true">✓</span>' : '';
  return `
            <li class="plan-feature-expandable">
              <div class="plan-feature-row">
                <button type="button" class="plan-detail-toggle" id="${btnId}" aria-expanded="false" aria-controls="${panelId}" aria-label="Show ${escapeHtml(sectionTitle)} details for ${escapeHtml(planName)} plan">+</button>${checkHtml}
                <strong>${bulletText}</strong>
              </div>${panelHtml}
            </li>`;
}

function renderPlanFeaturesBlock(planKey, planName, colIndex, rowLabels, showCheck = true) {
  return `
          <ul class="plan-features">${renderPlanFeatureItem(
    planKey,
    planName,
    'pricing',
    'Pricing plans',
    rowLabels[0],
    renderPlanKeyValuePanel(`panel-${planKey}-pricing`, 'Pricing plans', pricingPlansRows, colIndex),
    showCheck
  )}${renderPlanFeatureItem(
    planKey,
    planName,
    'features',
    'Features by plan',
    rowLabels[1],
    renderPlanKeyValuePanel(`panel-${planKey}-features`, 'Features by plan', featuresByPlanRows, colIndex),
    showCheck
  )}${renderPlanFeatureItem(
    planKey,
    planName,
    'storage',
    'Storage Add-ons',
    rowLabels[2],
    renderStorageAddonsPanel(`panel-${planKey}-storage`),
    showCheck
  )}
          </ul>`;
}

const otherAddonsTableRowsHtml = otherAddonsRows.map(row => `
                <tr>
                  <td><strong>${escapeHtml(row[0])}</strong></td>
                  <td>${escapeHtml(row[1])}</td>
                </tr>`).join('');

const pricingHeadStyles = `
  <style>
    .plan-features li.plan-feature-expandable {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 0;
    }

    .plan-feature-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      width: 100%;
    }

    .plan-detail-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      min-width: 22px;
      padding: 0;
      margin-top: -1px;
      border-radius: 6px;
      border: 1.5px solid #0F766E;
      background: #F0FDFA;
      color: #0F766E;
      font-size: 15px;
      font-weight: 800;
      line-height: 1;
      cursor: pointer;
      transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
    }

    .plan-detail-toggle:hover {
      background: #0F766E;
      color: #FFFFFF;
    }

    .plan-detail-toggle:focus-visible {
      outline: 2px solid var(--green);
      outline-offset: 2px;
    }

    .popular .plan-detail-toggle {
      border-color: #E5A93C;
      background: rgba(229, 169, 60, 0.14);
      color: #E5A93C;
    }

    .popular .plan-detail-toggle:hover {
      background: #E5A93C;
      color: #0F172A;
    }

    .popular .plan-detail-toggle:focus-visible {
      outline: 2px solid #E5A93C;
      outline-offset: 2px;
    }

    .plan-detail-panel {
      margin-top: 10px;
      padding: 12px;
      border-radius: 10px;
      border: 1px solid var(--line);
      background: #F8FAFC;
      font-size: 12px;
      line-height: 1.45;
      color: var(--navy);
    }

    .plan-detail-panel[hidden] {
      display: none;
    }

    .popular .plan-detail-panel {
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(255, 255, 255, 0.16);
      color: #F1F5F9;
    }

    .plan-detail-heading {
      font-size: 12px;
      font-weight: 800;
      color: #0F766E;
      margin-bottom: 8px;
      padding-bottom: 6px;
      border-bottom: 1px solid var(--line);
    }

    .popular .plan-detail-heading {
      color: #E5A93C;
      border-bottom-color: rgba(255, 255, 255, 0.14);
    }

    .plan-detail-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .plan-detail-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding-bottom: 6px;
      border-bottom: 1px dashed #E2E8F0;
    }

    .plan-detail-item:last-child {
      padding-bottom: 0;
      border-bottom: 0;
    }

    .popular .plan-detail-item {
      border-bottom-color: rgba(255, 255, 255, 0.12);
    }

    .plan-detail-label {
      color: var(--slate);
      font-weight: 600;
    }

    .popular .plan-detail-label {
      color: #CBD5E1;
    }

    .plan-detail-value {
      color: var(--navy);
      font-weight: 700;
    }

    .popular .plan-detail-value {
      color: #FFFFFF;
    }

    .plan-detail-note {
      margin: 0 0 8px;
      font-size: 11.5px;
      color: var(--slate);
      line-height: 1.45;
    }

    .popular .plan-detail-note {
      color: #CBD5E1;
    }

    .plan-detail-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }

    .plan-detail-table th,
    .plan-detail-table td {
      padding: 6px 4px;
      text-align: left;
      border-bottom: 1px solid var(--line);
    }

    .plan-detail-table th:last-child,
    .plan-detail-table td:last-child {
      text-align: right;
      font-weight: 700;
    }

    .plan-detail-table tbody tr:last-child td {
      border-bottom: 0;
    }

    .popular .plan-detail-table th,
    .popular .plan-detail-table td {
      border-bottom-color: rgba(255, 255, 255, 0.14);
      color: #F1F5F9;
    }

    .other-addons-section {
      margin-top: 36px;
      background: #FFFFFF;
      border: 1px solid var(--line);
      border-radius: 18px;
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }

    .other-addons-header {
      padding: 22px 24px 16px;
      border-bottom: 1px solid var(--line);
    }

    .other-addons-header h2 {
      margin: 0;
      font-size: 22px;
      font-weight: 850;
      letter-spacing: -0.5px;
      color: var(--navy);
    }

    .other-addons-table-wrap {
      overflow-x: auto;
    }
  </style>
`;

const pricingBody = `
  <!-- Hero Section -->
  <section class="page-hero pricing-hero">
    <div class="container" style="margin:0 auto;text-align:center;">
      <div class="eyebrow"><span class="dot"></span> PRICING</div>
      <h1 style="font-size:clamp(32px,4vw,50px);line-height:1.1;letter-spacing:-2px;margin:16px 0 14px;font-weight:850;color:var(--navy);">
        WatsBuy subscription plans
      </h1>
      <p style="font-size:16px;line-height:1.65;color:var(--slate);max-width:680px;margin:0 auto 24px;">
        Every customer you onboard generates recurring monthly revenue.
      </p>

      <!-- Monthly / Annual Tabs with 10% discount & Searchable Currency Selector -->
      <div class="pricing-toggle-wrap">
        <div class="pricing-controls-row">
          <div class="pricing-toggle" role="tablist" aria-label="Billing frequency toggle">
            <button type="button" class="toggle-btn active" id="btnMonthly" role="tab" aria-selected="true">Monthly</button>
            <button type="button" class="toggle-btn" id="btnYearly" role="tab" aria-selected="false">Yearly <span class="annual-badge">Save 10%</span></button>
          </div>

          <div class="currency-selector-wrap" id="currencySelectorWrap">
            <button type="button" class="currency-toggle-btn" id="currencyToggleBtn" aria-haspopup="listbox" aria-expanded="false" aria-controls="currencyDropdown" aria-label="Select display currency">
              <span class="currency-toggle-symbol" id="currencyToggleSymbol">$</span>
              <span id="currencyToggleCode">USD</span>
              <span class="currency-toggle-chevron" aria-hidden="true">▾</span>
            </button>
            <div class="currency-dropdown" id="currencyDropdown" hidden>
              <div class="currency-search-wrap">
                <input type="search" class="currency-search-input" id="currencySearchInput" placeholder="Search currency name, code, or symbol..." aria-label="Search currency by name, code, or symbol" autocomplete="off">
              </div>
              <div class="currency-options-list" id="currencyOptionsList" role="listbox" aria-label="Available currencies"></div>
            </div>
          </div>
        </div>
        <div class="currency-notice" id="currencyNotice" aria-live="polite">
          All prices are originally denominated in US Dollars (USD). Prices displayed in other currencies are converted based on the prevailing exchange rate at the time of conversion. As exchange rates fluctuate, the final amount in your local currency may vary accordingly. The USD pricing remains our standard reference price.
        </div>
      </div>
    </div>
  </section>

  <!-- 4 Plan Cards -->
  <section class="section pricing-cards-section">
    <div class="container">
      <div class="pricing-grid">
        <!-- Basic Plan ($49) -->
        <div class="price-card">
          <div class="plan-name">Basic</div>
          <div class="price-box">
            <span class="price-val" id="priceBasic">$49</span>
            <span class="price-period" id="periodBasic">/month</span>
            <span class="price-tax-note">(+taxes)</span>
            <span class="price-annual-note" id="noteBasic" style="display:none;">$529.20/year (+taxes) (save $58.80)</span>
          </div>
          <div class="plan-subtitle">Get Started</div>
          ${renderPlanFeaturesBlock('basic', 'Basic', 1, ['Pricing plans', 'Features', 'Storage Add-ons'], false)}

          <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px;">
            <a class="btn btn-primary btn-block" href="getting-started.html">Get Started →</a>
            <a class="btn btn-outline btn-block" href="trial.html?plan=Basic" onclick="openTrialModal('Basic Plan', event)">7-Day Free Trial</a>
          </div>
        </div>

        <!-- Growth Plan ($99 - MOST POPULAR) -->
        <div class="price-card popular">
          <div class="badge-popular">MOST POPULAR</div>
          <div class="plan-name">Growth</div>
          <div class="price-box">
            <span class="price-val" id="priceGrowth">$99</span>
            <span class="price-period" id="periodGrowth">/month</span>
            <span class="price-tax-note">(+taxes)</span>
            <span class="price-annual-note" id="noteGrowth" style="display:none;">$1,069.20/year (+taxes) (save $118.80)</span>
          </div>
          <div class="plan-subtitle">Most Popular</div>
          ${renderPlanFeaturesBlock('growth', 'Growth', 2, ['Pricing plans', 'Features', 'Storage Add-ons'], true)}

          <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px;">
            <a class="btn btn-primary btn-block" href="getting-started.html">Get Started</a>
            <a class="btn btn-outline btn-block" href="trial.html?plan=Growth" onclick="openTrialModal('Growth Plan', event)" style="background:#E5A93C;color:#000000;border-color:#E5A93C;font-weight:750;">7-Day Free Trial</a>
          </div>
        </div>

        <!-- Premium Plan ($149) -->
        <div class="price-card">
          <div class="plan-name">Premium</div>
          <div class="price-box">
            <span class="price-val" id="pricePremium">$149</span>
            <span class="price-period" id="periodPremium">/month</span>
            <span class="price-tax-note">(+taxes)</span>
            <span class="price-annual-note" id="notePremium" style="display:none;">$1,609.20/year (+taxes) (save $178.80)</span>
          </div>
          <div class="plan-subtitle">Full Power</div>
          ${renderPlanFeaturesBlock('premium', 'Premium', 3, ['Pricing plans', 'Features', 'Storage Add-ons'], true)}

          <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px;">
            <a class="btn btn-outline btn-block" href="getting-started.html">Get Started</a>
            <a class="btn btn-outline btn-block" href="trial.html?plan=Premium" onclick="openTrialModal('Premium Plan', event)">7-Day Free Trial</a>
          </div>
        </div>

        <!-- Enterprise Custom Plan -->
        <div class="price-card" style="background:#FAFBFB;">
          <div class="plan-name">Enterprise</div>
          <div class="price-box">
            <span class="price-val">Custom</span>
          </div>
          <div class="plan-subtitle">Tailored</div>
          ${renderPlanFeaturesBlock('enterprise', 'Enterprise', 4, ['Fully Workflow Customization', 'WhatsApp Flows', 'Payments &amp; Orders'], true)}

          <div style="margin-top:auto;">
            <a class="btn btn-outline btn-block" href="contact.html?interest=Enterprise%20Solutions">Contact Enterprise Sales →</a>
          </div>
        </div>
      </div>

      <!-- Other add-ons and service charges -->
      <div class="other-addons-section" id="other-addons">
        <div class="other-addons-header">
          <h2>Other add-ons and service charges</h2>
        </div>
        <div class="other-addons-table-wrap">
          <table class="comp-table">
            <thead>
              <tr>
                <th>Add-on or service</th>
                <th>Pricing</th>
              </tr>
            </thead>
            <tbody>${otherAddonsTableRowsHtml}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Frequently Asked Questions from references -->
      <div style="margin-top:48px;">
        <div class="section-head" style="margin-bottom:28px;">
          <span class="section-kicker">PRICING FAQS</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div style="max-width:850px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px;box-shadow:var(--shadow-sm);">
            <strong style="color:var(--navy);font-size:15px;display:block;margin-bottom:8px;">Do you offer annual billing discounts?</strong>
            <p style="color:var(--slate);font-size:13.5px;line-height:1.65;margin:0;">Yes. Save 10% with annual billing compared with paying monthly for 12 months. Annual subscriptions are billed upfront.</p>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px;box-shadow:var(--shadow-sm);">
            <strong style="color:var(--navy);font-size:15px;display:block;margin-bottom:8px;">Do I get both an online storefront and WhatsApp storefront?</strong>
            <p style="color:var(--slate);font-size:13.5px;line-height:1.65;margin:0;">Yes. All standard plans include a dual-platform online and WhatsApp storefront with custom domain integration and centralized product, inventory and order management.</p>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px;box-shadow:var(--shadow-sm);">
            <strong style="color:var(--navy);font-size:15px;display:block;margin-bottom:8px;">Are Meta messaging and payment processing fees included?</strong>
            <p style="color:var(--slate);font-size:13.5px;line-height:1.65;margin:0;">No. Applicable <a href="https://whatsappbusiness.com/products/platform-pricing/" target="_blank" rel="noopener" style="color:var(--green);font-weight:700;text-decoration:underline;">Meta charges</a>, payment gateway fees, taxes and optional add-on charges are separate.</p>
          </div>
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px;box-shadow:var(--shadow-sm);">
            <strong style="color:var(--navy);font-size:15px;display:block;margin-bottom:8px;">Can I upgrade my plan?</strong>
            <p style="color:var(--slate);font-size:13.5px;line-height:1.65;margin:0;">Contact the WatsBuy team to discuss plan upgrades and billing adjustments.</p>
          </div>
        </div>
      </div>

      <!-- Important Billing Inclusions & Meta Fees (with official Meta Link) -->
      <div style="background:var(--grey-bg);border:1px solid var(--line);border-radius:18px;padding:26px;margin-top:36px;font-size:13px;color:var(--slate);line-height:1.65;">
        <h4 style="font-size:15px;color:var(--navy);margin:0 0 12px;display:flex;align-items:center;gap:8px;">
          <span>ℹ️</span> Important billing inclusions &amp; Meta fees
        </h4>
        <ul style="margin:0 0 16px;padding-left:18px;">
          <li style="margin-bottom:8px;"><strong>Platform SaaS Inclusions:</strong> All subscription plans include the WhatsApp Store, official WhatsApp Cloud API connectivity, WhatsApp Flows checkout, catalogue, cart and order management, standard payment functionality, bulk broadcasting, Meta-approved messaging workflows, customer management, and analytics.</li>
          <li style="margin-bottom:8px;"><strong>Premium Add-ons &amp; Custom Integrations:</strong> Custom ERP integrations, custom workflows, additional message templates, payment gateway integrations, third-party API integrations, and other business-specific customizations are available at additional cost, subject to technical feasibility and applicable provider approvals.</li>
          <li style="margin-bottom:8px;"><strong>Official Meta Conversation Fees:</strong> WhatsApp Business messaging fees are determined directly by Meta based on conversation categories (Marketing, Utility, Authentication, and Service) and the recipient country code. Because Meta messaging rates vary across global regions and may be updated periodically by Meta, WatsBuy does not mark up or invent messaging rates. Meta conversation fees are billed directly through your Meta Business Manager payment method or passed through strictly at actual Meta rates.</li>
          <li><strong>No Hidden Lock-In:</strong> Monthly subscriptions can be upgraded or adjusted at any billing cycle. Annual billing provides an upfront 10% discount across all standard tiers.</li>
        </ul>
        <div style="padding-top:12px;border-top:1px solid var(--line);">
          <a href="https://whatsappbusiness.com/products/platform-pricing/" target="_blank" rel="noopener" style="color:var(--green);font-weight:750;display:inline-flex;align-items:center;gap:6px;">
            <span>🌐</span> View Official Meta WhatsApp Business Platform Pricing Documentation ↗
          </a>
        </div>
      </div>
    </div>
  </section>
`;

const pricingScripts = `
  <script>
    (function () {
      const BASE_USD_PLANS = {
        basic: 49,
        growth: 99,
        premium: 149
      };
      const ANNUAL_MULTIPLIER = 0.90;
      const STORAGE_CURRENCY_KEY = 'watsbuy_selected_currency';
      const STORAGE_RATES_KEY = 'watsbuy_fx_rates_cache';
      const RATES_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

      const CURRENCY_CATALOG = [
        { code: 'USD', name: 'US Dollar', symbol: '$', locale: 'en-US' },
        { code: 'INR', name: 'Indian Rupee', symbol: '₹', locale: 'en-IN' },
        { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', locale: 'en-US' },
        { code: 'EUR', name: 'Euro', symbol: '€', locale: 'en-IE' },
        { code: 'GBP', name: 'British Pound', symbol: '£', locale: 'en-GB' },
        { code: 'SAR', name: 'Saudi Riyal', symbol: '﷼', locale: 'en-US' },
        { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', locale: 'en-SG' },
        { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', locale: 'en-AU' },
        { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', locale: 'en-CA' },
        { code: 'QAR', name: 'Qatari Riyal', symbol: 'QR', locale: 'en-US' },
        { code: 'OMR', name: 'Omani Rial', symbol: 'OMR', locale: 'en-US' },
        { code: 'KWD', name: 'Kuwaiti Dinar', symbol: 'KD', locale: 'en-US' },
        { code: 'BHD', name: 'Bahraini Dinar', symbol: 'BD', locale: 'en-US' },
        { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', locale: 'en-MY' },
        { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', locale: 'id-ID' },
        { code: 'PHP', name: 'Philippine Peso', symbol: '₱', locale: 'en-PH' },
        { code: 'ZAR', name: 'South African Rand', symbol: 'R', locale: 'en-ZA' },
        { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', locale: 'en-NG' },
        { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', locale: 'en-KE' },
        { code: 'EGP', name: 'Egyptian Pound', symbol: 'E£', locale: 'en-US' },
        { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', locale: 'pt-BR' },
        { code: 'MXN', name: 'Mexican Peso', symbol: 'MX$', locale: 'es-MX' },
        { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', locale: 'de-CH' },
        { code: 'JPY', name: 'Japanese Yen', symbol: '¥', locale: 'ja-JP' },
        { code: 'KRW', name: 'South Korean Won', symbol: '₩', locale: 'ko-KR' },
        { code: 'VND', name: 'Vietnamese Dong', symbol: '₫', locale: 'vi-VN' },
        { code: 'THB', name: 'Thai Baht', symbol: '฿', locale: 'th-TH' },
        { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', locale: 'en-BD' },
        { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs', locale: 'en-LK' },
        { code: 'PKR', name: 'Pakistani Rupee', symbol: 'Rs', locale: 'en-PK' },
        { code: 'NPR', name: 'Nepalese Rupee', symbol: 'रू', locale: 'en-NP' },
        { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', locale: 'en-NZ' },
        { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', locale: 'en-HK' },
        { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', locale: 'zh-CN' },
        { code: 'TWD', name: 'New Taiwan Dollar', symbol: 'NT$', locale: 'zh-TW' },
        { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', locale: 'sv-SE' },
        { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', locale: 'nb-NO' },
        { code: 'DKK', name: 'Danish Krone', symbol: 'kr', locale: 'da-DK' },
        { code: 'PLN', name: 'Polish Zloty', symbol: 'zł', locale: 'pl-PL' },
        { code: 'TRY', name: 'Turkish Lira', symbol: '₺', locale: 'tr-TR' },
        { code: 'ILS', name: 'Israeli New Shekel', symbol: '₪', locale: 'en-US' },
        { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', locale: 'cs-CZ' },
        { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', locale: 'hu-HU' },
        { code: 'RON', name: 'Romanian Leu', symbol: 'lei', locale: 'ro-RO' },
        { code: 'COP', name: 'Colombian Peso', symbol: 'COL$', locale: 'es-CO' },
        { code: 'CLP', name: 'Chilean Peso', symbol: 'CLP$', locale: 'es-CL' },
        { code: 'ARS', name: 'Argentine Peso', symbol: 'AR$', locale: 'es-AR' },
        { code: 'PEN', name: 'Peruvian Sol', symbol: 'S/', locale: 'es-PE' },
        { code: 'UAH', name: 'Ukrainian Hryvnia', symbol: '₴', locale: 'uk-UA' }
      ];

      let currencies = CURRENCY_CATALOG.slice();
      let billingCycle = 'monthly';
      let selectedCurrency = 'USD';
      let liveRates = { USD: 1 };
      let ratesState = 'idle'; // idle | loading | ready | unavailable
      let rateFetchPromise = null;
      let focusedOptionIndex = -1;

      const btnMonthly = document.getElementById('btnMonthly');
      const btnYearly = document.getElementById('btnYearly');
      const priceBasic = document.getElementById('priceBasic');
      const priceGrowth = document.getElementById('priceGrowth');
      const pricePremium = document.getElementById('pricePremium');
      const periodBasic = document.getElementById('periodBasic');
      const periodGrowth = document.getElementById('periodGrowth');
      const periodPremium = document.getElementById('periodPremium');
      const noteBasic = document.getElementById('noteBasic');
      const noteGrowth = document.getElementById('noteGrowth');
      const notePremium = document.getElementById('notePremium');

      const currencySelectorWrap = document.getElementById('currencySelectorWrap');
      const currencyToggleBtn = document.getElementById('currencyToggleBtn');
      const currencyToggleSymbol = document.getElementById('currencyToggleSymbol');
      const currencyToggleCode = document.getElementById('currencyToggleCode');
      const currencyDropdown = document.getElementById('currencyDropdown');
      const currencySearchInput = document.getElementById('currencySearchInput');
      const currencyOptionsList = document.getElementById('currencyOptionsList');
      const currencyNotice = document.getElementById('currencyNotice');

      function safeGetStorage(key) {
        try {
          return window.localStorage.getItem(key);
        } catch (_) {
          return null;
        }
      }

      function safeSetStorage(key, value) {
        try {
          window.localStorage.setItem(key, value);
        } catch (_) {
          // Ignore storage restrictions
        }
      }

      function getCurrencyMeta(code) {
        return currencies.find(function (c) { return c.code === code; }) || {
          code: code,
          name: code,
          symbol: code,
          locale: 'en-US'
        };
      }

      function mergeExtraIsoCurrencies(ratesObj) {
        if (!ratesObj || typeof ratesObj !== 'object') return;
        const existingCodes = new Set(currencies.map(function (c) { return c.code; }));
        const displayNames = typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
          ? new Intl.DisplayNames(['en'], { type: 'currency' })
          : null;

        Object.keys(ratesObj).sort().forEach(function (code) {
          if (!/^[A-Z]{3}$/.test(code) || existingCodes.has(code)) return;
          let name = code;
          if (displayNames) {
            try {
              const resolvedName = displayNames.of(code);
              if (resolvedName) name = resolvedName;
            } catch (_) {
              name = code;
            }
          }
          let symbol = code;
          try {
            const parts = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: code,
              currencyDisplay: 'narrowSymbol'
            }).formatToParts(0);
            const symPart = parts.find(function (p) { return p.type === 'currency'; });
            if (symPart && symPart.value) symbol = symPart.value;
          } catch (_) {
            symbol = code;
          }
          currencies.push({ code: code, name: name, symbol: symbol, locale: 'en-US' });
          existingCodes.add(code);
        });
      }

      function formatCurrency(amount, code) {
        const meta = getCurrencyMeta(code);
        const locale = meta.locale || 'en-US';
        try {
          const baseFmt = new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: code,
            currencyDisplay: code === 'USD' ? 'symbol' : 'narrowSymbol'
          });
          const maxDigits = baseFmt.resolvedOptions().maximumFractionDigits;
          const digits = Number.isFinite(maxDigits) ? maxDigits : 2;
          const factor = Math.pow(10, digits);
          const rounded = Math.round((amount + Number.EPSILON) * factor) / factor;
          const isWhole = digits === 0 || Math.abs(rounded - Math.round(rounded)) < 1e-9;

          return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: code,
            currencyDisplay: code === 'USD' ? 'symbol' : 'narrowSymbol',
            minimumFractionDigits: isWhole ? 0 : digits,
            maximumFractionDigits: isWhole ? 0 : digits
          }).format(rounded);
        } catch (_) {
          const fallbackRounded = Math.round((amount + Number.EPSILON) * 100) / 100;
          return meta.symbol + ' ' + fallbackRounded.toFixed(2);
        }
      }

      function formatExchangeRate(rate) {
        if (rate >= 100) return rate.toFixed(2);
        if (rate >= 1) return rate.toFixed(4);
        return rate.toFixed(6);
      }

      function readCachedRates() {
        const raw = safeGetStorage(STORAGE_RATES_KEY);
        if (!raw) return null;
        try {
          const parsed = JSON.parse(raw);
          if (!parsed || !parsed.rates || !parsed.fetchedAt) return null;
          if (Date.now() - parsed.fetchedAt > RATES_CACHE_TTL_MS) return null;
          if (typeof parsed.rates !== 'object' || Object.keys(parsed.rates).length < 2) return null;
          parsed.rates.USD = 1;
          return parsed.rates;
        } catch (_) {
          return null;
        }
      }

      function normalizeExternalRates(json) {
        if (!json || typeof json !== 'object') return null;
        const raw = json.rates || json.conversion_rates;
        if (!raw || typeof raw !== 'object') return null;
        const clean = {};
        Object.keys(raw).forEach(function (code) {
          if (!/^[A-Z]{3}$/.test(code)) return;
          const n = Number(raw[code]);
          if (Number.isFinite(n) && n > 0) clean[code] = n;
        });
        if (Object.keys(clean).length === 0) return null;
        clean.USD = 1;
        return clean;
      }

      async function fetchJsonWithTimeout(url, timeoutMs) {
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs) : null;
        try {
          const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return await res.json();
        } finally {
          if (timer) clearTimeout(timer);
        }
      }

      async function loadLiveRates() {
        if (ratesState === 'ready') return true;
        if (rateFetchPromise) return rateFetchPromise;

        const cached = readCachedRates();
        if (cached) {
          liveRates = cached;
          ratesState = 'ready';
          mergeExtraIsoCurrencies(liveRates);
          return true;
        }

        ratesState = 'loading';
        rateFetchPromise = (async function () {
          const endpoints = [];
          if (window.location.protocol !== 'file:') {
            endpoints.push('/api/exchange-rates');
          }
          endpoints.push('https://open.er-api.com/v6/latest/USD');
          endpoints.push('https://api.frankfurter.app/latest?from=USD');

          for (let i = 0; i < endpoints.length; i++) {
            try {
              const data = await fetchJsonWithTimeout(endpoints[i], 6000);
              const normalized = normalizeExternalRates(data);
              if (normalized && Object.keys(normalized).length > 1) {
                liveRates = normalized;
                ratesState = 'ready';
                safeSetStorage(STORAGE_RATES_KEY, JSON.stringify({
                  rates: normalized,
                  fetchedAt: Date.now()
                }));
                mergeExtraIsoCurrencies(liveRates);
                return true;
              }
            } catch (_) {
              // Try next endpoint
            }
          }

          ratesState = 'unavailable';
          return false;
        })();

        try {
          return await rateFetchPromise;
        } finally {
          rateFetchPromise = null;
        }
      }

      function getActiveCurrencyAndRate() {
        if (selectedCurrency === 'USD') {
          return { displayCode: 'USD', rate: 1, fallbackReason: null };
        }
        const rate = liveRates && Number(liveRates[selectedCurrency]);
        if (Number.isFinite(rate) && rate > 0) {
          return { displayCode: selectedCurrency, rate: rate, fallbackReason: null };
        }
        if (ratesState === 'loading') {
          return { displayCode: 'USD', rate: 1, fallbackReason: 'loading' };
        }
        return { displayCode: 'USD', rate: 1, fallbackReason: 'unavailable' };
      }

      function renderCurrencyTrigger() {
        const meta = getCurrencyMeta(selectedCurrency);
        if (currencyToggleSymbol) currencyToggleSymbol.textContent = meta.symbol;
        if (currencyToggleCode) currencyToggleCode.textContent = meta.code;
      }

      function renderPricing() {
        const active = getActiveCurrencyAndRate();
        const displayCode = active.displayCode;
        const rate = active.rate;
        const isYearly = billingCycle === 'yearly';

        if (btnMonthly && btnYearly) {
          btnMonthly.classList.toggle('active', !isYearly);
          btnMonthly.setAttribute('aria-selected', isYearly ? 'false' : 'true');
          btnYearly.classList.toggle('active', isYearly);
          btnYearly.setAttribute('aria-selected', isYearly ? 'true' : 'false');
        }

        const plans = [
          { key: 'basic', priceEl: priceBasic, periodEl: periodBasic, noteEl: noteBasic },
          { key: 'growth', priceEl: priceGrowth, periodEl: periodGrowth, noteEl: noteGrowth },
          { key: 'premium', priceEl: pricePremium, periodEl: periodPremium, noteEl: notePremium }
        ];

        plans.forEach(function (plan) {
          const monthlyConverted = BASE_USD_PLANS[plan.key] * rate;
          if (!isYearly) {
            if (plan.priceEl) plan.priceEl.textContent = formatCurrency(monthlyConverted, displayCode);
            if (plan.periodEl) plan.periodEl.textContent = '/month';
            if (plan.noteEl) plan.noteEl.style.display = 'none';
          } else {
            const effectiveMonthly = monthlyConverted * ANNUAL_MULTIPLIER;
            const annualTotal = monthlyConverted * 12 * ANNUAL_MULTIPLIER;
            const annualSavings = monthlyConverted * 12 * (1 - ANNUAL_MULTIPLIER);
            if (plan.priceEl) plan.priceEl.textContent = formatCurrency(effectiveMonthly, displayCode);
            if (plan.periodEl) plan.periodEl.textContent = '/mo billed annually';
            if (plan.noteEl) {
              plan.noteEl.textContent = formatCurrency(annualTotal, displayCode) + '/year (+taxes) (save ' + formatCurrency(annualSavings, displayCode) + ')';
              plan.noteEl.style.display = 'block';
            }
          }
        });

        if (currencyNotice) {
          const selectedMeta = getCurrencyMeta(selectedCurrency);
          const standardNoticeText = 'All prices are originally denominated in US Dollars (USD). Prices displayed in other currencies are converted based on the prevailing exchange rate at the time of conversion. As exchange rates fluctuate, the final amount in your local currency may vary accordingly. The USD pricing remains our standard reference price.';
          currencyNotice.classList.remove('warning');
          if (selectedCurrency === 'USD') {
            currencyNotice.textContent = standardNoticeText;
          } else if (active.fallbackReason === 'loading') {
            currencyNotice.textContent = 'Loading live exchange rate for ' + selectedMeta.name + ' (' + selectedMeta.code + ')… Displaying USD prices in the meantime.';
          } else if (active.fallbackReason === 'unavailable') {
            currencyNotice.classList.add('warning');
            currencyNotice.textContent = 'Live exchange rate for ' + selectedMeta.name + ' (' + selectedMeta.code + ') is currently unavailable, so prices are displayed in USD. ' + standardNoticeText;
          } else {
            currencyNotice.textContent = standardNoticeText;
          }
        }
      }

      function renderCurrencyOptions(filterText) {
        if (!currencyOptionsList) return;
        const query = String(filterText || '').trim().toLowerCase();
        const filtered = currencies.filter(function (c) {
          if (!query) return true;
          return (
            c.code.toLowerCase().includes(query) ||
            c.name.toLowerCase().includes(query) ||
            c.symbol.toLowerCase().includes(query)
          );
        });

        currencyOptionsList.innerHTML = '';
        focusedOptionIndex = -1;

        if (filtered.length === 0) {
          const emptyEl = document.createElement('div');
          emptyEl.className = 'currency-empty';
          emptyEl.textContent = 'No matching currency found.';
          currencyOptionsList.appendChild(emptyEl);
          return;
        }

        filtered.forEach(function (c) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'currency-option' + (c.code === selectedCurrency ? ' active' : '');
          btn.setAttribute('role', 'option');
          btn.setAttribute('data-code', c.code);
          btn.setAttribute('aria-selected', c.code === selectedCurrency ? 'true' : 'false');

          const mainSpan = document.createElement('span');
          mainSpan.className = 'currency-option-main';

          const codeSpan = document.createElement('span');
          codeSpan.className = 'currency-option-code';
          codeSpan.textContent = c.code;

          const nameSpan = document.createElement('span');
          nameSpan.className = 'currency-option-name';
          nameSpan.textContent = c.name;

          mainSpan.appendChild(codeSpan);
          mainSpan.appendChild(nameSpan);

          const symbolSpan = document.createElement('span');
          symbolSpan.className = 'currency-option-symbol';
          symbolSpan.textContent = c.symbol;

          btn.appendChild(mainSpan);
          btn.appendChild(symbolSpan);

          btn.addEventListener('click', function () {
            selectCurrency(c.code);
          });

          currencyOptionsList.appendChild(btn);
        });
      }

      function openCurrencyDropdown() {
        if (!currencyDropdown || !currencyToggleBtn) return;
        currencyDropdown.hidden = false;
        currencyToggleBtn.setAttribute('aria-expanded', 'true');
        renderCurrencyOptions(currencySearchInput ? currencySearchInput.value : '');
        if (currencySearchInput) {
          setTimeout(function () {
            currencySearchInput.focus();
            currencySearchInput.select();
          }, 20);
        }
      }

      function closeCurrencyDropdown(restoreFocus) {
        if (!currencyDropdown || !currencyToggleBtn) return;
        currencyDropdown.hidden = true;
        currencyToggleBtn.setAttribute('aria-expanded', 'false');
        focusedOptionIndex = -1;
        if (restoreFocus) currencyToggleBtn.focus();
      }

      function selectCurrency(code) {
        selectedCurrency = code;
        safeSetStorage(STORAGE_CURRENCY_KEY, code);
        renderCurrencyTrigger();
        closeCurrencyDropdown(true);

        if (code !== 'USD' && (!liveRates || !Number.isFinite(liveRates[code]))) {
          renderPricing();
          loadLiveRates().then(function () {
            renderCurrencyOptions(currencySearchInput ? currencySearchInput.value : '');
            renderPricing();
          });
          return;
        }
        renderPricing();
      }

      if (btnMonthly && btnYearly) {
        btnMonthly.addEventListener('click', function () {
          billingCycle = 'monthly';
          renderPricing();
        });
        btnYearly.addEventListener('click', function () {
          billingCycle = 'yearly';
          renderPricing();
        });
      }

      if (currencyToggleBtn && currencyDropdown) {
        currencyToggleBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          if (currencyDropdown.hidden) {
            openCurrencyDropdown();
          } else {
            closeCurrencyDropdown(false);
          }
        });
      }

      if (currencySearchInput) {
        currencySearchInput.addEventListener('input', function () {
          renderCurrencyOptions(currencySearchInput.value);
        });
        currencySearchInput.addEventListener('keydown', function (e) {
          const options = currencyOptionsList ? currencyOptionsList.querySelectorAll('.currency-option') : [];
          if (e.key === 'Escape') {
            e.preventDefault();
            closeCurrencyDropdown(true);
            return;
          }
          if (!options.length) return;
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            focusedOptionIndex = (focusedOptionIndex + 1) % options.length;
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            focusedOptionIndex = focusedOptionIndex <= 0 ? options.length - 1 : focusedOptionIndex - 1;
          } else if (e.key === 'Enter') {
            e.preventDefault();
            const target = focusedOptionIndex >= 0 ? options[focusedOptionIndex] : options[0];
            if (target) selectCurrency(target.getAttribute('data-code'));
            return;
          } else {
            return;
          }

          options.forEach(function (opt, idx) {
            opt.classList.toggle('focused', idx === focusedOptionIndex);
            if (idx === focusedOptionIndex) opt.scrollIntoView({ block: 'nearest' });
          });
        });
      }

      document.addEventListener('click', function (e) {
        if (currencySelectorWrap && !currencySelectorWrap.contains(e.target)) {
          closeCurrencyDropdown(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && currencyDropdown && !currencyDropdown.hidden) {
          closeCurrencyDropdown(true);
        }
      });

      // Initialize persisted currency selection (default USD) and load live exchange rates
      const savedCurrency = safeGetStorage(STORAGE_CURRENCY_KEY);
      if (savedCurrency && /^[A-Z]{3}$/.test(savedCurrency)) {
        selectedCurrency = savedCurrency;
      }
      renderCurrencyTrigger();
      renderCurrencyOptions('');
      renderPricing();

      loadLiveRates().then(function () {
        renderCurrencyTrigger();
        renderCurrencyOptions(currencySearchInput ? currencySearchInput.value : '');
        renderPricing();
      });
    })();

    // Expandable plan detail panels (+ / −)
    document.querySelectorAll('.plan-detail-toggle').forEach(function (button) {
      button.addEventListener('click', function () {
        var panelId = button.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        var isExpanded = button.getAttribute('aria-expanded') === 'true';
        var nextExpanded = !isExpanded;
        button.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
        button.textContent = nextExpanded ? '\\u2212' : '+';
        panel.hidden = !nextExpanded;
      });
    });
  </script>
`;

fs.writeFileSync('pricing.html', wrapPage('Transparent SaaS Pricing Plans — WatsBuy', 'Explore WatsBuy subscription plans: Basic $49/mo, Growth $99/mo, Premium $149/mo, and Enterprise Custom. Save 10% on annual billing.', 'pricing', pricingBody, pricingHeadStyles, pricingScripts), 'utf8');
console.log('Saved pricing.html');


// ==========================================
// 6. ENTERPRISE.HTML (Enterprise)
// ==========================================
// Content from references/watsbuy-enterprise.html
const enterpriseBody = `
  <!-- Hero Section -->
  <section class="page-hero">
    <div class="container text-left" style="max-width:900px;margin:0 auto;text-align:center;">
      <div class="eyebrow"><span class="dot"></span> WATSBUY ENTERPRISE SOLUTIONS</div>
      <h1 style="font-size:clamp(32px,4vw,50px);line-height:1.1;letter-spacing:-2px;margin:16px 0 14px;font-weight:850;color:var(--navy);">
        Enterprise-Grade Commerce. <br><em class="text-green" style="font-style:normal;">Built for Scale.</em>
      </h1>
      <p style="font-size:18px;font-weight:750;color:var(--green);margin:0 0 14px;">
        Unlimited Possibilities. Customized Solutions. Intelligent Automation.
      </p>
      <p style="font-size:16px;line-height:1.65;color:var(--slate);max-width:760px;margin:0 auto 24px;">
        Transform enterprise commerce with high-volume engagement, intelligent workflow automation, fully branded customer journeys, and integrations tailored to your business.
      </p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:12px;">
        <a class="btn btn-primary" href="#enquiry">Talk to Enterprise Team →</a>
        <a class="btn btn-outline" href="#capabilities">Explore Capabilities ↓</a>
      </div>
      <div style="font-size:12px;color:var(--slate);">
        Enterprise solutions are scoped and priced based on your requirements.
      </div>
    </div>
  </section>

  <!-- Complete Enterprise Capabilities -->
  <section class="section" id="capabilities">
    <div class="container">
      <div class="section-head">
        <span class="section-kicker">Complete Enterprise Capabilities</span>
        <h2>One Platform. <em class="text-green" style="font-style:normal;">Every Commerce Workflow.</em></h2>
        <p>Build a connected customer experience across marketing, shopping, fulfillment, support and analytics.</p>
      </div>

      <div class="cards-grid-3">
        <div class="feature-box">
          <div class="box-icon">⚡</div>
          <h3>High-Throughput Broadcasts</h3>
          <p style="margin-bottom:12px;">Reach large audiences through personalized WhatsApp campaigns and measurable engagement.</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--slate);line-height:1.65;">
            <li>Bulk and targeted promotional broadcasts</li>
            <li>Customer segmentation and retargeting</li>
            <li>Meta-approved templates and workflows</li>
            <li>Campaign engagement analytics</li>
            <li>Throughput subject to Meta limits and eligibility</li>
          </ul>
        </div>

        <div class="feature-box">
          <div class="box-icon">🔄</div>
          <h3>End-to-End Business Automation</h3>
          <p style="margin-bottom:12px;">Reduce repetitive tasks and connect every stage of the customer journey.</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--slate);line-height:1.65;">
            <li>Automated enquiry-to-order journeys</li>
            <li>Order, payment and delivery notifications</li>
            <li>Abandoned-cart follow-up workflows</li>
            <li>Support and complaint automation</li>
            <li>Event-triggered messages and business rules</li>
            <li>Escalation and human handoff</li>
          </ul>
        </div>

        <div class="feature-box">
          <div class="box-icon">🎨</div>
          <h3>Customized Design &amp; Custom Branding</h3>
          <p style="margin-bottom:12px;">Tailor the shopping experience and operational tools to your brand.</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--slate);line-height:1.65;">
            <li>Custom-branded storefront experiences</li>
            <li>Enterprise-specific UI/UX and dashboards</li>
            <li>Custom forms and customer journeys</li>
            <li>Multi-brand and multi-location setups</li>
            <li>Role-based access and reporting</li>
            <li>Custom branding options by agreement</li>
          </ul>
        </div>

        <div class="feature-box">
          <div class="box-icon">🔌</div>
          <h3>Custom ERP &amp; Third-Party Integration</h3>
          <p style="margin-bottom:12px;">Synchronize enterprise data and workflows through scoped integrations.</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--slate);line-height:1.65;">
            <li>SAP, Oracle and Microsoft Dynamics</li>
            <li>Tally, Zoho and proprietary systems</li>
            <li>Product, inventory and order synchronization</li>
            <li>API and webhook connectivity</li>
            <li>Payment gateway, logistics and CRM links</li>
            <li>Custom middleware where required</li>
          </ul>
        </div>

        <div class="feature-box">
          <div class="box-icon">📊</div>
          <h3>Advanced Analytics &amp; Intelligence</h3>
          <p style="margin-bottom:12px;">Monitor sales, customer engagement and operational performance.</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--slate);line-height:1.65;">
            <li>Sales and order dashboards</li>
            <li>Campaign conversion reporting</li>
            <li>Customer retention and behavior insights</li>
            <li>Custom KPIs and management reports</li>
            <li>Multi-location performance monitoring</li>
          </ul>
        </div>

        <div class="feature-box">
          <div class="box-icon">🛡️</div>
          <h3>Enterprise Security, SLA &amp; Support</h3>
          <p style="margin-bottom:12px;">Design a support model suited to business-critical operations with agreed service commitments.</p>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--slate);line-height:1.65;">
            <li>Custom SLA and escalation matrix</li>
            <li>Priority incident response options</li>
            <li>Dedicated technical account management options</li>
            <li>Role-based permissions and audit logging</li>
            <li>Data protection and configurable security controls</li>
            <li>Quarterly performance and service reviews</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Approach Banner -->
  <section class="section section-soft" id="approach">
    <div class="container">
      <div style="background:var(--navy);color:#fff;border-radius:22px;padding:48px 36px;text-align:center;box-shadow:var(--shadow-md);">
        <h2 style="font-size:clamp(26px,3.5vw,38px);color:#fff;letter-spacing:-1.2px;margin:0 0 14px;">
          Your Business. Your Workflows. <br><span class="text-green">One Unified Platform.</span>
        </h2>
        <p style="color:#C6D7DE;max-width:740px;margin:0 auto 24px;line-height:1.75;font-size:15.5px;">
          From customer engagement to custom enterprise integrations, WatsBuy helps bring sales, marketing, automation and operations together through WhatsApp.
        </p>
        <a class="btn btn-primary" href="#enquiry" style="padding:13px 28px;">Discuss Your Requirements →</a>
      </div>
    </div>
  </section>

  <!-- Integration Visual Architecture -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <span class="section-kicker">Connected Ecosystem</span>
        <h2>Enterprise Integrations at Scale.</h2>
        <p>WatsBuy acts as the intelligent conversational layer connecting your legacy systems directly to the customer on WhatsApp.</p>
      </div>

      <div style="background:#fff;border:1px solid var(--line);border-radius:20px;padding:32px;box-shadow:var(--shadow-sm);max-width:960px;margin:0 auto;">
        <div style="display:grid;grid-template-columns:1fr auto 1.2fr auto 1fr;gap:14px;align-items:center;text-align:center;">
          <div style="background:var(--grey-bg);border:1px solid var(--line);border-radius:12px;padding:16px;">
            <div style="font-size:22px;margin-bottom:6px;">🏬</div>
            <strong style="display:block;font-size:13px;color:var(--navy);">Enterprise ERP / WMS</strong>
            <small style="color:var(--slate);font-size:10.5px;">SAP · Oracle · Tally · Zoho</small>
          </div>

          <div style="font-size:18px;color:var(--green);font-weight:800;">⇄</div>

          <div style="background:var(--navy);color:#fff;border-radius:14px;padding:20px;">
            <div style="font-size:22px;margin-bottom:6px;">⚡</div>
            <strong style="display:block;font-size:15px;color:#fff;">WatsBuy Enterprise Engine</strong>
            <small style="color:var(--mint-accent);font-size:11.5px;">Business Logic · Order Routing · Flows</small>
          </div>

          <div style="font-size:18px;color:var(--green);font-weight:800;">⇄</div>

          <div style="background:var(--grey-bg);border:1px solid var(--line);border-radius:12px;padding:16px;">
            <div style="font-size:22px;margin-bottom:6px;">📱</div>
            <strong style="display:block;font-size:13px;color:var(--navy);">WhatsApp Shopper</strong>
            <small style="color:var(--slate);font-size:10.5px;">2-Tap Flows · UPI · Support</small>
          </div>
        </div>

        <div style="border-top:1px solid var(--line);margin-top:24px;padding-top:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;text-align:left;font-size:12.5px;color:var(--slate);">
          <div>
            <strong style="color:var(--navy);display:block;margin-bottom:4px;">1. Real-Time Stock Feeds</strong>
            Inventory balances synchronize instantly from your ERP so shoppers never see out-of-stock items.
          </div>
          <div>
            <strong style="color:var(--navy);display:block;margin-bottom:4px;">2. Automated Order Booking</strong>
            Confirmed WhatsApp orders are automatically posted into your ERP sales ledger without manual re-keying.
          </div>
          <div>
            <strong style="color:var(--navy);display:block;margin-bottom:4px;">3. Instant Dispatch Alerts</strong>
            Courier tracking updates and delivery confirmations trigger automated WhatsApp updates to the buyer.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Enterprise Lead Form Section (#enquiry) -->
  <section class="section section-soft" id="enquiry">
    <div class="container">
      <div style="display:grid;grid-template-columns:0.95fr 1.05fr;gap:40px;align-items:start;">
        <div>
          <div class="eyebrow" style="margin-bottom:10px;"><span class="dot"></span> LET'S BUILD YOUR SOLUTION</div>
          <h2 style="font-size:clamp(28px,3.2vw,38px);color:var(--navy);letter-spacing:-1.2px;margin:0 0 16px;">
            Talk to Our <em class="text-green" style="font-style:normal;">Enterprise Team.</em>
          </h2>
          <p style="font-size:15px;color:var(--slate);line-height:1.7;margin-bottom:16px;">
            Tell us about your business, existing systems and automation goals. We will review the requirements and discuss a suitable solution architecture, implementation scope and commercial proposal.
          </p>
          <div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;margin-bottom:20px;">
            <strong style="font-size:13.5px;color:var(--navy);display:block;margin-bottom:6px;">Custom solutions may include:</strong>
            <p style="font-size:13px;color:var(--slate);line-height:1.6;margin:0;">
              Bespoke shopping journeys, workflow automation, ERP integrations, enterprise dashboards and tailored support.
            </p>
          </div>
          <p style="font-size:12px;color:var(--slate);line-height:1.55;margin:0;">
            <em>Availability, integration scope, performance and service levels are confirmed through technical assessment and written agreement. WhatsApp messaging remains subject to Meta policies and platform availability.</em>
          </p>
        </div>

        <div class="form-card" style="box-shadow:var(--shadow-md);">
          <h3 style="font-size:20px;color:var(--navy);font-weight:800;margin:0 0 16px;">Enterprise Consultation Request</h3>
          <form id="enterpriseLeadForm" onsubmit="handleEnterpriseSubmit(event)">
            <div class="form-grid">
              <div class="field">
                <label for="enterpriseName">Full Name *</label>
                <input id="enterpriseName" type="text" required placeholder="Your name">
              </div>
              <div class="field">
                <label for="enterpriseCompany">Company Name *</label>
                <input id="enterpriseCompany" type="text" required placeholder="Company name">
              </div>
              <div class="field">
                <label for="enterpriseEmail">Business Email *</label>
                <input id="enterpriseEmail" type="email" required placeholder="you@company.com">
              </div>
              <div class="field">
                <label for="enterprisePhone">Phone / WhatsApp *</label>
                <input id="enterprisePhone" type="tel" required placeholder="+91 ...">
              </div>
              <div class="field">
                <label for="enterpriseCountry">Country</label>
                <input id="enterpriseCountry" type="text" placeholder="Country">
              </div>
              <div class="field">
                <label for="enterpriseVolume">Estimated Monthly Message Volume</label>
                <select id="enterpriseVolume">
                  <option value="Not sure yet">Not sure yet</option>
                  <option value="Under 10,000">Under 10,000</option>
                  <option value="10,000–100,000">10,000–100,000</option>
                  <option value="100,000–1 million">100,000–1 million</option>
                  <option value="Above 1 million">Above 1 million</option>
                </select>
              </div>
              <div class="field full">
                <label for="enterpriseRequirements">Primary Requirements *</label>
                <select id="enterpriseRequirements" required>
                  <option value="">Select your main requirement</option>
                  <option value="Full Business Automation">Full Business Automation</option>
                  <option value="Custom ERP / CRM Integration">Custom ERP / CRM Integration</option>
                  <option value="Custom Branding &amp; Storefront Design">Custom Branding &amp; Storefront Design</option>
                  <option value="High-Volume Broadcasts">High-Volume Broadcasts</option>
                  <option value="Complete Enterprise Solution">Complete Enterprise Solution</option>
                </select>
              </div>
              <div class="field full">
                <label for="enterpriseDetails">Tell Us About Your Project</label>
                <textarea id="enterpriseDetails" rows="3" placeholder="Existing platforms, workflows, desired integrations, timelines..."></textarea>
              </div>
            </div>

            <div style="margin-top:20px;">
              <button type="submit" class="btn btn-primary btn-block" style="padding:13px 24px;font-size:14px;font-weight:750;">
                Submit
              </button>
            </div>

            <div class="form-status" id="enterpriseStatus">
              ✓ <strong>Enterprise enquiry submitted!</strong> Our enterprise solutions team will review your requirements and reach out to discuss architecture, timeline, and commercial proposal.
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
`;

const enterpriseScripts = `
  <script>
    function handleEnterpriseSubmit(e) {
      e.preventDefault();
      const form = document.getElementById('enterpriseLeadForm');
      const name = document.getElementById('enterpriseName');
      const company = document.getElementById('enterpriseCompany');
      const email = document.getElementById('enterpriseEmail');
      const phone = document.getElementById('enterprisePhone');
      const country = document.getElementById('enterpriseCountry');
      const volume = document.getElementById('enterpriseVolume');
      const requirements = document.getElementById('enterpriseRequirements');
      const details = document.getElementById('enterpriseDetails');

      if (name && !name.value.trim()) { name.focus(); return; }
      if (company && !company.value.trim()) { company.focus(); return; }
      if (email && !email.value.trim()) { email.focus(); return; }
      if (phone && !phone.value.trim()) { phone.focus(); return; }
      if (requirements && !requirements.value.trim()) { requirements.focus(); return; }
      if (form && !form.checkValidity()) { form.reportValidity(); return; }

      const status = document.getElementById('enterpriseStatus');
      if (typeof window.submitWatsBuyLead !== 'function') return;

      window.submitWatsBuyLead({
        form: form,
        statusEl: status,
        formName: 'Enterprise Consultation Request',
        fields: {
          enterpriseName: name ? name.value.trim() : '',
          enterpriseCompany: company ? company.value.trim() : '',
          enterpriseEmail: email ? email.value.trim() : '',
          enterprisePhone: phone ? phone.value.trim() : '',
          enterpriseCountry: country ? country.value.trim() : '',
          enterpriseVolume: volume ? volume.value.trim() : '',
          enterpriseRequirements: requirements ? requirements.value.trim() : '',
          enterpriseDetails: details ? details.value.trim() : ''
        },
        onSuccess: function () {
          if (status) {
            status.style.display = 'block';
            status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          if (typeof showConfirmationModal === 'function') {
            showConfirmationModal(
              'Enterprise Enquiry Submitted!',
              'Thank you for contacting WatsBuy Enterprise Solutions. Our enterprise architecture team has received your details and will connect with you to review custom integrations, throughput requirements, and commercial SLA terms.',
              'ENQUIRY RECEIVED'
            );
          }
        }
      });
    }
  </script>
`;

fs.writeFileSync('enterprise.html', wrapPage('Enterprise Solutions — WatsBuy', 'Enterprise-grade conversational commerce solutions: high-throughput broadcasts, business automation, custom ERP integrations, and tailored branded experiences.', 'enterprise', enterpriseBody, '', enterpriseScripts), 'utf8');
console.log('Saved enterprise.html');
