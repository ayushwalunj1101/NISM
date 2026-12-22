// In every question the FIRST option is the correct one. The page shuffles them.
const u4 = a => [...new Set(a)].slice(0, 4); // first four different options
const oneOf = a => a[rnd(0, a.length - 1)];
const nf = x => (+(+x).toFixed(2)).toLocaleString('en-IN');
const sg = x => (x < 0 ? '−' : '');
const tm = x => sg(x) + nf(Math.abs(x)) + (Math.abs(x) == 1 ? ' time' : ' times'), cr = x => sg(x) + 'Rs ' + nf(Math.abs(x)) + ' crore', lk = x => sg(x) + 'Rs ' + nf(Math.abs(x)) + ' lakh';
const pn = x => nf(x) + '%', r2 = x => +(+x).toFixed(2);
const tbl = (head, rows) => '<div class="tw"><table><tr>' + head.map(h => `<th>${h}</th>`).join('') + '</tr>' + rows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</table></div>';
// the workbook case study uses this table (Rs lakh, except EPS and PE)
const WB = tbl(['Rs lakh', 'A, 2XX8', 'A, 2XX9 E', 'B, 2XX8', 'B, 2XX9 E'], [['Operating revenue', '8,642.0', '9,100.0', '6,427.0', '7,524.0'], ['EBITDA', '4,611.8', '4,754.6', '3,375.2', '3,938.8'], ['Net profit', '2,376.5', '2,763.1', '1,607.8', '1,962.8'], ['EPS (Rs)', '17.0', '19.5', '26.8', '32.2'], ['PE ratio (times)', '17.7', '15.4', '21.9', '18.2'], ['Cash, cash equivalents, investments', '165.0', '169.0', '54.0', '57.0'], ['Other assets', '4,402.5', '4,518.0', '3,685.8', '4,010.0'], ['<b>Total assets</b>', '4,567.5', '4,687.0', '3,739.8', '4,067.0'], ['Debt', '1,598.6', '1,640.5', '1,540.0', '1,626.8'], ['Equity', '2,968.9', '3,046.6', '2,199.8', '2,440.2']]);
const CH = {
id: 'ch10',
topics: {
  pv: ['Price, value and why we value', '#price'],
  app: ['Three approaches', '#approaches'],
  dcf: ['DCF and the dividend model', '#dcf'],
  fcf: ['FCFE, FCFF and terminal value', '#fcf'],
  wacc: ['Discount rate: CAPM and WACC', '#wacc'],
  yld: ['Dividend yield, P/E and PEG', '#pe'],
  ev: ['EV multiples', '#ev'],
  ast: ['Asset-based measures', '#assets'],
  rel: ['Peers, deals, SOTP, new age', '#relative'],
  obj: ['Objectivity and key points', '#objectivity'],
},
bank: [
// ---------- price, value, why we value, sources of value
['pv', '"Price is what you pay and value is what you get." The workbook says this is frequently stated by:',
 ['Warren Buffett', 'Seth Klarman', 'Peter Lynch', 'Benjamin Graham'],
 'The line is Warren Buffett\'s. Seth Klarman is quoted for a different line: price is set by the most panicked seller.'],
['pv', 'According to the Seth Klarman quote that opens the chapter, in capital markets price is set by:',
 ['The most panicked seller', 'The most patient long-term buyer', 'The largest shareholder', 'The stock exchange'],
 'Klarman: "price is set by the most panicked seller; value, which is determined by cash flows and assets, is not." The opportunity lies in finding the greatest divergence between price and value.'],
['pv', 'Which statement about price and value is correct, as per the workbook?',
 ['Price is known to all, while value depends on the valuer\'s analysis at a point in time', 'Value is known to all, while price depends on the analyst\'s own judgement at a point in time', 'Price and value are the same number for every listed company', 'Value is published by the exchange each day and price is estimated'],
 'Price is available from the stock market and known to everyone. Value is the result of one valuer\'s evaluation and analysis at a point in time.'],
['pv', 'The final output of a valuation exercise can at best be considered:',
 ['An educated estimate', 'A precise and final figure', 'A guaranteed sale price', 'A legal minimum price'],
 'The inputs are uncertain, so there is no formula that gives a precise number. With proper due diligence the result is an educated estimate.'],
['pv', 'Why is valuation often called "an art as well as a science"?',
 ['It needs knowledge, experience and professional judgement together', 'It is carried out only by engineers and artists who work as one team', 'It uses formulas that always give one exact answer', 'It depends only on the mood of the stock market'],
 'No formula throws up a precise number. A fair valuation needs a combination of knowledge, experience and professional judgement.'],
['pv', 'Which of these is NOT one of the reasons for valuation listed in the workbook?',
 ['Fixing the daily closing price of a share on the exchange', 'Buying or selling a business as part of an investment exercise', 'Mergers and acquisitions', 'Accounting, taxation and other regulatory and legal requirements'],
 'The listed reasons are buying a business, selling a business, mergers and acquisitions, a general sense of value for owners, fair treatment of stakeholders in an equity swap, and accounting, tax, regulatory and legal needs. The closing price is set by trading.'],
['pv', 'Valuation is needed to give fair treatment to different sets of stakeholders in the case of:',
 ['An equity swap', 'A stock split', 'A bonus issue', 'A change of statutory auditor'],
 'In an equity swap, shareholders of one company receive shares of another. Both businesses must be valued to fix a fair exchange ratio.'],
['pv', 'Whatever the objective, the purpose of a valuation is to:',
 ['Relate price to value and judge if the asset is fairly, over or under priced', 'Predict the exact price at which the asset will trade exactly one year from today', 'Find the highest price at which the asset has ever traded', 'Replace the market price with the book value of the asset'],
 'Valuation compares price with value. The conclusion is that the asset is fairly priced, over-priced or under-priced. Since inputs are uncertain, valuers usually present several scenarios.'],
['pv', 'Warren Buffett says there are only two sources of value in a business. They are:',
 ['Earnings and assets', 'Sales and brand names', 'Debt and equity', 'Price and volume'],
 '"There are only two sources of value in a business: Earnings and Assets." The earnings-based and asset-based measures in this chapter follow from this.'],
['pv', 'Any asset gives two streams of cash flows. Which pair is it?',
 ['Periodic earnings and a final inflow when the asset is sold', 'Monthly interest income and a yearly issue of bonus shares to holders', 'Brokerage income and a tax refund', 'Trading profits and listing gains'],
 'A bond gives coupons and then redemption. A share gives dividends and then sale proceeds. Real estate gives rent and then an appreciated value on sale.'],
['pv', 'How does the workbook say a lender looks at collateral?',
 ['As a fall-back, since the lender first checks that cash flows can repay the loan', 'As the primary factor, since future cash flows cannot be estimated by any lender at all', 'As something lenders are not allowed to accept from a business', 'As a replacement for checking the borrower\'s cash flows'],
 'Lenders first make sure that the business can generate the cash flows to meet its obligations. Collateral is only a fall-back if their cash flow estimates prove wrong.'],
['pv', 'A company is being wound up. What does the workbook warn about its assets and liabilities?',
 ['Assets may fetch far less than the balance sheet shows, but liabilities must be settled in full', 'Assets always fetch more than the balance sheet shows, so liabilities are never a cause for worry', 'Liabilities shrink in the same proportion as the assets', 'Equity holders are paid first, before any liability is settled'],
 'Whether business assets can pay off all liabilities and settle the equity holders is always doubtful. Assets may be worth a lot less than their balance sheet figure, while outstanding liabilities must be settled in full.'],
// ---------- three approaches
['app', 'The workbook classifies asset valuation into three broad categories. Which list is correct?',
 ['Cost based, cash flow based and selling price based', 'Cash flow based, trading volume based and time based', 'Cost based, tax based and age based', 'Book based, bank based and broker based'],
 'Cost based valuation, cash flow based (intrinsic) valuation, and selling price-based (relative) valuation.'],
['app', 'The cost based approach values an asset on the cost of creating it. It is suitable only for a buyer who:',
 ['Has a choice between buying the asset and making it', 'Wants to sell the asset again within a few days of buying it', 'Has no knowledge of the industry', 'Invests only through mutual funds'],
 'If you can build the asset yourself, the cost of building it is a sensible benchmark. Without that choice the number means little.'],
['app', 'Why is the cost based approach generally not suitable for financial investors in the stock market?',
 ['They typically cannot build and run such a company on their own', 'They are not allowed by the regulator to see the cost of any asset', 'They always know the cash flows with certainty', 'They only buy bonds, which have no cost'],
 'Most stock market investors do not have the option of building and running the company themselves, so "make versus buy" does not apply to them.'],
['app', 'Which type of investor may consider the cost based approach?',
 ['A strategic investor who intends to carry on the business for the long term', 'An arbitrageur who trades the small price gaps between two stock exchanges every day', 'A day trader who closes all positions by evening', 'A retail investor who holds a few hundred shares'],
 'Strategic investors, who mean to run the business into the long term, may weigh the cost of building it against the cost of buying it.'],
['app', 'Cost based valuation often involves:',
 ['Technical assessment by engineers', 'Discounting dividends at the cost of equity', 'Comparing P/E ratios of peers', 'Counting the users of a mobile app'],
 'Because it needs engineers to assess what the asset would cost to build, it is seldom used by financial investors. The chapter therefore discusses the other two approaches.'],
['app', 'Intrinsic valuation assigns value to an asset based on:',
 ['What an investor would pay for the cash flow the asset generates', 'What the asset is shown at in the latest audited balance sheet of its owner', 'What the asset would cost to build again today', 'What similar assets were sold for last month'],
 'Intrinsic, or cash flow based, valuation discounts the cash flow of the asset at a rate that reflects the return the investor expects.'],
['app', 'Intrinsic valuation can be divided into two categories. They are:',
 ['Risk neutral valuation and real world valuation', 'Stand-alone valuation and consolidated valuation', 'Trading valuation and transaction valuation', 'Trailing valuation and forward valuation'],
 'Risk neutral valuation adjusts the cash flows for probability. Real world valuation adjusts the discount rate for risk.'],
['app', 'In risk neutral valuation:',
 ['Cash flows are adjusted by the probability of realising them, then discounted at the risk-free rate', 'The single most likely cash flows are discounted at the risk-free rate plus a suitable premium for risk', 'Cash flows are ignored and only the cost of the asset is used', 'The price of similar assets is used without any discounting'],
 'The uncertainty is handled in the cash flows, by weighting them with their probability. So the discount rate needs no risk premium: the risk-free rate is used.'],
['app', 'Which companies are typically valued using the risk neutral approach (embedded value and appraisal value)?',
 ['Insurance companies', 'Steel companies', 'Software companies', 'Hotel and restaurant companies'],
 'Insurance companies are typically valued this way. Embedded value itself is the present value of probability-adjusted future cash flows.'],
['app', 'In real world valuation, the most likely cash flow is discounted at:',
 ['The risk-free rate plus a suitable risk premium', 'The dividend yield of the share on that day alone', 'The risk-free rate alone', 'The rate of inflation alone'],
 'Here the uncertainty in the cash flows is handled in the discount rate, by adding a risk premium to the risk-free rate.'],
['app', 'Where is the uncertainty of cash flows handled in the two kinds of intrinsic valuation?',
 ['Risk neutral: in the cash flows. Real world: in the discount rate', 'Risk neutral: in the discount rate. Real world: in the cash flows', 'In both, only in the discount rate', 'In both, it is ignored'],
 'Risk neutral valuation weights cash flows by probability and uses the risk-free rate. Real world valuation takes the most likely cash flow and adds a risk premium to the rate.'],
// ---------- DCF idea, bond example, dividend discount model
['dcf', 'A bond pays 9% interest a year and is redeemed after 10 years at its face value of Rs 1,00,000. Investors also expect 9% for this maturity and credit quality. What is the bond worth today?',
 ['Rs 1,00,000', 'Rs 1,90,000', 'Rs 91,000', 'Rs 42,241'],
 'Value is the present value of all future cash flows. When the coupon rate equals the discount rate, the present value equals the face value. A higher expected return would make it worth less, a lower one more.'],
['dcf', 'If interest rates in the economy rise, the price of a bond would:',
 ['Fall', 'Rise', 'Stay the same', 'Become zero'],
 'Workbook sample question 1. The bond\'s fixed cash flows are discounted at a higher rate, so the present value falls. The workbook marks "Fall".'],
['dcf', 'If the bond in a DCF example is replaced with equity, the coupons and the redemption value are replaced by:',
 ['Dividends and the expected proceeds from selling the share', 'Bonus shares and the price at which the share was first issued', 'Interest and the face value of the share', 'Brokerage and the listing gain'],
 'Every asset is priced the same way. For equity, dividends take the place of coupons and the expected sale proceeds take the place of redemption.'],
['dcf', 'What makes valuing equity by cash flows harder than valuing a bond?',
 ['The amount and timing of equity cash flows are unknown and uncertain', 'The coupons on a bond change every single day along with the stock market', 'Equity has no cash flows of any kind', 'The discount rate for a bond is always zero'],
 'For a bond, the quantum and timing of cash flows are known with certainty. For equity, dividends, the sale price and their timing are all uncertain.'],
['dcf', 'Conceptually, DCF is the most appropriate approach when three things are known with certainty. Which of these is NOT one of them?',
 ['The book value of the assets', 'The stream of future cash flows', 'The timings of the cash flows', 'The rate of return expected by investors'],
 'The three are the stream of future cash flows, their timings, and the expected rate of return (the discount rate). With these, the rest is simple mathematics.'],
['dcf', 'The two principal factors that drive a DCF valuation are:',
 ['The expected cash flows and the discount rate', 'The dividend yield and the price to earnings ratio', 'The share price and the trading volume', 'The face value and the book value'],
 'Estimating the expected cash flows, and deciding the rate used to discount them. Analysts who differ on either reach different values, and the models can be very sensitive to some inputs.'],
['dcf', 'The workbook lists three approaches to DCF models. They are:',
 ['Dividend discount, free cash flow to equity and free cash flow to firm', 'Trading multiples, transaction multiples and sum of the parts valuation', 'Price to earnings, price to book and price to sales', 'Cost based, risk neutral and relative'],
 'DDM discounts dividends, FCFE discounts cash available to equity holders, and FCFF discounts cash available to all providers of capital.'],
['dcf', 'In the dividend discount model, expected future dividends are discounted at:',
 ['The cost of equity', 'The cost of debt', 'The weighted average cost of capital', 'The risk-free rate'],
 'Dividends go only to equity shareholders, so they are discounted at the return those shareholders require.'],
['dcf', 'The dividend discount model is most suitable for:',
 ['Mature companies in defensive industries that pay regular, substantial dividends', 'High growth companies that reinvest all of their profit and pay no dividend at all', 'Start-ups that have not yet made a profit', 'Loss-making companies that are about to be liquidated'],
 'The model needs regular and substantial dividends, which are typical of matured companies in the defensive industry.'],
['dcf', 'Why does the dividend discount model need estimates and assumptions that bond valuation does not?',
 ['Equity has a perpetual life in theory, and dividends are not contractual', 'Equity has a fixed maturity date, and its dividends are fixed by a contract', 'Bonds pay no cash until maturity, unlike shares', 'Dividends are always higher than coupons'],
 'A bond has a fixed life and contractual coupons. A share theoretically lives for ever and the company is not bound to pay any dividend.'],
['dcf', 'The Gordon growth model is also referred to as the:',
 ['Perpetual growth model', 'Capital asset pricing model', 'Two-stage growth model', 'Sum-of-the-parts model'],
 'It values a dividend-paying company whose dividend is expected to grow perpetually at a constant rate.'],
['dcf', 'For cost of equity k and constant dividend growth g, the Gordon growth model gives the fair value of a share as:',
 ['D1 ÷ (k − g)', 'D1 ÷ (k + g)', 'D1 × (k − g)', 'D1 ÷ k × g'],
 'P = D1 ÷ (k − g), where D1 is the dividend expected at the end of the year.'],
['dcf', 'In the Gordon growth model, D1 is the:',
 ['Dividend expected to be received at the end of the year', 'Debt of the company as it stands at the end of the first year', 'Dividend that was paid one year ago', 'Discount rate for the first year'],
 'D1 is the next dividend. If a question gives the dividend just paid (D0), first grow it: D1 = D0 × (1 + g).'],
['dcf', 'Which assumption does the Gordon growth model make about the growth rate?',
 ['It is lower than the cost of equity', 'It is higher than the cost of equity', 'It is equal to the risk-free rate', 'It changes every year'],
 'The growth rate must be constant and lower than the cost of equity. Otherwise k − g is zero or negative and the formula gives no meaningful value.'],
['dcf', 'In the Gordon growth model, all else equal, what happens to the fair value when the expected growth rate g is raised (but stays below k)?',
 ['It rises', 'It falls', 'It does not change', 'It becomes negative'],
 'A higher g makes k − g smaller, so D1 ÷ (k − g) becomes larger. A higher cost of equity k does the opposite.'],
// ---------- FCFE, FCFF, two stages, terminal value
['fcf', 'What is one of the problems in using the dividend discount model?',
 ['It cannot be used for companies that do not pay dividends', 'It works only for companies that are in a high growth phase', 'It cannot be used for companies that have any debt', 'It needs the WACC, which is hard to estimate'],
 'Even well-performing companies may pay little or no dividend because they reinvest the money. The FCFE model is the alternative.'],
['fcf', 'Which company does the workbook give as an example of a well-performing company that has never paid a dividend?',
 ['Alphabet', 'Colgate Palmolive', 'ITC', 'Britannia'],
 'Alphabet Inc., the parent company of Google, is the workbook\'s example. Alphabet has in fact paid dividends since 2024, but in the exam follow the workbook.'],
['fcf', 'As per the workbook, free cash flow to equity is computed from the cash flow statement as:',
 ['Operating cash flow − capital expenditure − interest payments ± net borrowings', 'Operating cash flow + capital expenditure + interest payments − net borrowings', 'Net profit + dividends − capital expenditure − tax', 'EBITDA − depreciation − interest − tax'],
 'Start with operating cash flow, deduct capital expenditure and interest payments, add new borrowings and deduct repayments.'],
['fcf', 'As per the workbook, FCFE models are most likely to be useful for companies that are:',
 ['In a high growth phase', 'In liquidation', 'Paying out all their profit as dividend', 'Free of any capital expenditure'],
 'High growth companies reinvest and pay little dividend, so the dividend model does not suit them.'],
['fcf', 'Why is it inappropriate to assume one constant growth rate for a company in its high growth phase?',
 ['Its current growth is unsustainable for ever and may even exceed the cost of capital', 'Its current growth is always much lower than the long-term growth rate of the whole economy', 'Its cash flows are known with certainty', 'Its cost of capital is zero during this phase'],
 'A very high growth rate cannot last in the long run. If g is above the cost of capital, the constant growth formula breaks down. So the value is worked out in two stages.'],
['fcf', 'In a two-stage FCFE valuation, the value of equity is:',
 ['PV of FCFE in the high growth phase + PV of the terminal value', 'Terminal value − the total FCFE earned in the high growth phase', 'FCFE of the first year × the P/E ratio', 'Book value of equity + FCFE of the last year'],
 'Stage one is the present value of each year\'s FCFE in the high growth phase. Stage two is the terminal value: the perpetual stream after that phase, valued by the Gordon growth model with FCFE in place of dividends, and also brought to present value.'],
['fcf', 'The terminal value is calculated at the end of the high growth phase. What must still be done to it?',
 ['It has to be discounted further to its present value', 'It has to be multiplied by the number of years of high growth', 'It has to be reduced by the dividends paid', 'Nothing, it is already a present value'],
 'The Gordon formula gives the value at the end of the high growth phase. That future value must be discounted back to today.'],
['fcf', 'What is one of the major challenges in using the FCFE model?',
 ['Without an objective debt policy, net borrowings cannot be estimated objectively', 'Operating cash flow is never disclosed by listed companies in their annual reports', 'It needs the dividend history of at least twenty years', 'It can be used only for banks and insurers'],
 'If the company has no stated debt policy, future borrowings have to be estimated on arbitrary considerations, which can bias the valuation. So analysts often prefer FCFF.'],
['fcf', 'FCFF represents the free cash flow:',
 ['Before considering any cash flows pertaining to any source of capital', 'After paying the interest on loans and repaying all the loans that fall due', 'After paying dividends to equity shareholders', 'Before paying any operating expenses'],
 'FCFF is the cash available to all providers of capital, lenders and shareholders together.'],
['fcf', 'As per the workbook\'s table, FCFF is computed from the cash flow statement as:',
 ['Operating cash flow − capital expenditure − tax benefit on interest payments', 'Operating cash flow − capital expenditure − interest payments ± net borrowings', 'Operating cash flow + capital expenditure + interest payments', 'Net profit − dividends − capital expenditure'],
 'This is the table in the workbook. Its last row is printed as "Free cash flow to equity", which is a slip: the table is the FCFF calculation.'],
['fcf', 'Under the indirect method, FCFF is calculated as:',
 ['EBIT × (1 − tax rate) + depreciation and non-cash charges − increase in non-cash working capital − capital expenditure', 'EBIT × (1 + tax rate) − depreciation and non-cash charges + increase in non-cash working capital + capital expenditure', 'Net profit − depreciation − capital expenditure − net borrowings', 'EBITDA × tax rate + interest payments − dividends'],
 'Take after-tax operating profit, add back non-cash charges, deduct the increase (or add the decrease) in non-cash working capital, and deduct capital expenditure (or add the sale of assets).'],
['fcf', 'Apart from depreciation, which non-cash charges are added back in the FCFF calculation?',
 ['Amortisation of capital expenses and loss on sale of assets', 'Interest paid to lenders and dividend paid to the shareholders', 'Income tax paid and GST paid', 'Salaries and rent'],
 'Amortisation and a loss on sale of assets reduce profit without using cash, so they are added back. A gain on the sale of assets is deducted.'],
['fcf', 'How is a gain on the sale of assets treated in the FCFF and FCFE calculations?',
 ['It is deducted', 'It is added back', 'It is ignored', 'It is multiplied by the tax rate'],
 'A loss on sale of assets is a non-cash charge and is added back. A gain on sale is deducted.'],
['fcf', 'Which pairing of cash flow and discount rate is correct?',
 ['FCFF with WACC, and FCFE with cost of equity', 'FCFF with cost of equity, and FCFE with WACC', 'FCFF and FCFE both with the cost of debt', 'FCFF and FCFE both with the risk-free rate'],
 'FCFF is the cash flow available to all sources of capital, so it is discounted by the WACC, which considers both debt and equity. FCFE belongs to equity alone and is discounted using the cost of equity.'],
['fcf', 'Once the value of the business is estimated from FCFF, the value of equity is derived by subtracting:',
 ['Minority interest, preferred share capital and interest-bearing debt', 'Reserves and surplus, share premium and all of the retained earnings', 'Trade payables, provisions and deferred tax', 'Cash, inventory and receivables'],
 'What is left after the claims of minority shareholders, preference shareholders and lenders belongs to the equity shareholders. Minority interest is the stake of outside shareholders in a subsidiary that the parent controls.'],
['fcf', 'To arrive at enterprise value from the firm value, the workbook says to deduct:',
 ['Surplus cash, cash equivalents and short-term investments', 'Fixed assets, intangible assets and capital work in progress', 'Trade receivables and inventory', 'Share capital and reserves'],
 'These are not usually required for the current business operations, so they are taken out to reach enterprise value.'],
['fcf', 'The perpetual growth rate used for terminal value is often capped at:',
 ['The long-term nominal GDP growth rate of the markets where the company operates', 'The highest rate of growth that the company has achieved in any year of its history', 'The company\'s weighted average cost of capital', 'Twice the rate of inflation'],
 'A business cannot grow faster than the economy till perpetuity. The analyst may use a lower rate if that looks appropriate.'],
['fcf', 'Besides the perpetual growth model, how can the terminal value be calculated?',
 ['EBITDA (or EBIT) at the end of the high growth period × an EV/EBITDA (or EV/EBIT) multiple', 'Net profit in the first year of the high growth period × the dividend yield of comparable firms', 'Book value of equity × the cost of debt', 'Revenue of the last year ÷ the number of shares'],
 'This takes the expected sale value of the business at the end of the high growth phase. The multiple is decided from comparable firms.'],
['fcf', 'A rudimentary forecast extrapolates historical growth. Analysts refine it with the internal determinants of growth, which are:',
 ['The proportion of earnings ploughed back and the return on equity expected on it', 'The dividend yield of the share and its price to dividend ratio over the last five years', 'The number of employees and the size of the head office', 'The face value and the market price of the share'],
 'Growth comes from how much of the earnings is reinvested in the business and the return on equity that the reinvested money earns.'],
// ---------- discount rate: CAPM and WACC
['wacc', 'In most valuation exercises, the cost of debt is taken as:',
 ['The prevailing interest rate for borrowers of comparable credit quality', 'The coupon rate on government securities of the longest available maturity', 'The dividend yield of the company\'s shares', 'The return on the stock market index'],
 'Cost of debt is the prevailing interest rate in the economy for borrowers with comparable credit quality.'],
['wacc', 'The cost of equity is:',
 ['The rate of return required by the company\'s common shareholders', 'The rate of interest charged by the company\'s bankers on its term loans', 'The dividend per share divided by the face value', 'The brokerage paid for buying the share'],
 'It is the return that common shareholders require on their investment. It is generally computed with the CAPM.'],
['wacc', 'The Capital Asset Pricing Model (CAPM) establishes the relationship between:',
 ['Risk and expected return', 'Market price and book value', 'Sales and profit', 'Debt and equity'],
 'CAPM links the return an investor should expect to the systematic risk taken. It forms the basis for the cost of equity.'],
['wacc', 'As per the CAPM, the cost of equity Ke equals:',
 ['Rf + β × (Rm − Rf)', 'Rm + β × (Rf − Rm)', 'Rf × β + Rm', 'β × (Rm + Rf)'],
 'Ke = Rf + β × (Rm − Rf). Rf is the risk-free rate, Rm the return expected on a market portfolio and β the beta. These are the three components of the CAPM.'],
['wacc', 'The equity beta of a firm is:',
 ['The sensitivity of its stock return to the market return', 'The share of its profit that is paid to the government as tax', 'The ratio of its debt to its equity', 'The growth rate of its dividends'],
 'Beta is a proxy for the systematic risk of the firm and reflects both its business risk and its financial risk.'],
['wacc', 'In the CAPM, (Rm − Rf) is called the:',
 ['Market risk premium', 'Risk-free rate of return', 'Cost of debt', 'Terminal growth rate'],
 '(Rm − Rf) is the market risk premium (MRP): the extra return the market offers over the risk-free rate.'],
['wacc', 'The workbook calls β × (Rm − Rf), the amount paid to the investor over and above the risk-free rate, the:',
 ['Equity risk premium', 'Market risk premium', 'Weighted average cost of capital', 'After-tax cost of debt'],
 'Note the workbook\'s wording: (Rm − Rf) alone is the market risk premium, and β × (Rm − Rf) is the equity risk premium for this share.'],
['wacc', 'A share has a beta of exactly 1. As per the CAPM, its cost of equity equals:',
 ['The expected market return, Rm', 'The risk-free rate of return, Rf', 'The market risk premium, Rm − Rf', 'Twice the risk-free rate, 2 × Rf'],
 'Ke = Rf + 1 × (Rm − Rf) = Rm. A share that moves exactly with the market must offer the market\'s return.'],
['wacc', 'The WACC of a firm is calculated as:',
 ['Ke × We + Kd × (1 − Tax) × Wd', 'Ke × Wd + Kd × (1 − Tax) × We', 'Ke × (1 − Tax) × We + Kd × Wd', '(Ke + Kd) ÷ 2 × (1 − Tax)'],
 'Each cost is weighted by the share of that capital in equity plus debt: We = Equity ÷ (Equity + Debt), Wd = Debt ÷ (Equity + Debt). Only the cost of debt is multiplied by (1 − tax).'],
['wacc', 'In the WACC formula, which cost is multiplied by (1 − tax rate)?',
 ['The cost of debt only', 'The cost of equity only', 'Both costs', 'Neither cost'],
 'WACC = [Ke × We] + [Kd × (1 − Tax) × Wd]. The tax adjustment sits only on the debt part.'],
['wacc', 'A company has no debt at all. Its WACC is equal to:',
 ['Its cost of equity', 'Its cost of debt', 'The risk-free rate', 'Zero'],
 'With Wd = 0 and We = 1, WACC = Ke × 1 + 0 = Ke.'],
['wacc', 'What does the workbook warn about DCF valuations?',
 ['They may give erroneous output if cash flows and the discount rate are not estimated with rigour', 'They are always more accurate than relative valuation, whatever the quality of the inputs used', 'They cannot be used for any company that has debt', 'They need no assumptions once the WACC is known'],
 'DCF is only as good as its inputs. The discount rate should reflect the risk in the cash flows. Without sufficient rigour in estimating both, the output can be wrong.'],
// ---------- relative valuation: dividend yield, P/E, PEG
['yld', 'Compared with DCF, what does relative valuation give the analyst?',
 ['A sense of whether something is cheap or expensive, not an absolute value', 'An exact absolute value that needs no judgement or comparison of any kind', 'The cost of building the business again', 'The exact price of the share one year later'],
 'We compare "what we pay" (the price) with "what we get" (the earnings and assets). This gives a sense of valuation: not the absolute valuation, but whether something is cheap or expensive.'],
['yld', 'Dividend yield is defined as:',
 ['Dividend per share ÷ Current price of the stock', 'Current price of the stock ÷ Dividend per share', 'Dividend per share ÷ Earnings per share', 'Dividend per share ÷ Face value of the share'],
 'Dividend yield = DPS ÷ current price. Its reciprocal is the price to dividend ratio.'],
['yld', 'The price to dividend ratio is a measure of:',
 ['What the market is willing to pay for a rupee of dividend', 'What the company pays as tax on each rupee of dividend it declares', 'How many years the company has paid a dividend', 'How much of the profit is paid out as dividend'],
 'Price ÷ dividend per share. At a price of Rs 50 and a dividend of Rs 5 the market pays 10 times the dividend.'],
['yld', 'A company pays a dividend of Rs 5 a share. In the workbook\'s table, what are the dividend yield and the price to dividend ratio at a price of Rs 200?',
 ['2.5% and 40 times', '10% and 10 times', '5% and 20 times', '40% and 2.5 times'],
 'Yield = 5 ÷ 200 = 2.5%. Price to dividend = 200 ÷ 5 = 40 times. At Rs 50 the same dividend gives 10% and 10 times.'],
['yld', 'Bonds offer a 10% coupon and the investor pays tax at 30%. What is the post-tax return on the bonds in the workbook\'s example?',
 ['7%', '3%', '10%', '13%'],
 '10% × (1 − 30%) = 7%. The workbook compares this with a dividend yield of 10% at a price of Rs 50, which it treats as a post-tax return.'],
['yld', 'If equity yields are in general higher than bond yields, the workbook says that:',
 ['Equity is available cheap, which is typical when markets are down', 'Equity is expensive, which is typical in the late stage of a bull market', 'Bonds are certain to default soon', 'Dividends are certain to be cut soon'],
 'High equity yields mean low prices for the dividends and earnings on offer. This is typically true when markets are down. During bull markets, equity yields are quite lower than bond yields.'],
['yld', 'A stock has a higher dividend yield than comparable stocks and the market. What does the workbook say?',
 ['It may be seen as a value pick, but a high payout may also signal limited avenues for expansion', 'It is always a value pick, and no further analysis of the fundamentals of the company is ever needed', 'It is always overvalued, and should be sold', 'It shows that the company has no profits'],
 'A high payout may indicate limited avenues for expansion and investment, which can limit capital appreciation. So compare the market metric with the company\'s fundamentals.'],
['yld', 'What are "companion variables"?',
 ['Company fundamentals that are related to a market valuation metric', 'The two prices at which a share opens and closes on the same trading day', 'The shares of two companies in the same group', 'The auditors and the directors of a company'],
 'A market-determined metric should be checked against the relevant fundamental. The related fundamental metrics are called companion variables.'],
['yld', 'Which pairing of valuation metric and companion variable does the workbook give?',
 ['P/E with growth rate or ROE, and EV/EBITDA with ROI', 'P/E with inventory days, and EV/EBITDA with receivables', 'P/E with face value, and EV/EBITDA with dividend', 'P/E with tax rate, and EV/EBITDA with share count'],
 'A low multiple may be a truly underpriced pick, or may reflect a fundamental weakness. The companion variable tells which.'],
['yld', 'What is the earnings yield, if the price of a stock is Rs 195 and EPS is Rs 13?',
 ['6.67 percent', '15 percent', '0.067 percent', '0.15 percent'],
 'Workbook sample question 2. Earnings yield = EPS ÷ price = 13 ÷ 195 = 6.67%. The 15 is the P/E ratio, 195 ÷ 13.'],
['yld', 'How is the price to earnings ratio calculated?',
 ['Current price of stock ÷ Earnings per share', 'Earnings per share ÷ Current price of stock', 'Current price of stock × Earnings per share', 'Earnings per share − Current price of stock'],
 'Workbook sample question 3. P/E = price ÷ EPS. Turned upside down it is the earnings yield, which analysts move to when dividend yields are quite low.'],
['yld', 'The earnings yield is the reciprocal of the:',
 ['Price to earnings ratio', 'Price to book value ratio', 'Dividend yield', 'PEG ratio'],
 'Earnings yield = EPS ÷ price. P/E = price ÷ EPS. A P/E of 20 is an earnings yield of 5%.'],
['yld', 'The P/E ratio indicates:',
 ['The amount an investor needs to invest to receive 1 unit of profit', 'The amount of dividend an investor receives on each 1 unit of investment', 'The number of shares issued for 1 unit of profit', 'The amount of debt taken for 1 unit of equity'],
 'A P/E of 15 means the investor pays Rs 15 for every Re 1 of yearly profit.'],
['yld', 'A forward P/E ratio is calculated using the current market price and:',
 ['The forecasted EPS', 'The historical EPS', 'The face value of the share', 'The dividend per share'],
 'The ordinary P/E uses historical EPS. The forward P/E uses forecasted EPS.'],
['yld', 'Why may investors be willing to pay a higher P/E for a company?',
 ['They expect above average growth, or a turnaround in its performance', 'They expect its profits to fall steadily over the next several years', 'They expect it to be liquidated soon', 'They expect its risk to rise sharply'],
 'A high P/E reflects expectations: above average growth in future, or a turnaround.'],
['yld', 'All else held constant, a stock with a higher P/E than its peer group and the market is considered:',
 ['Expensive', 'Undervalued', 'Risk-free', 'Illiquid'],
 'A relatively high P/E means more is being paid per rupee of profit. A relatively low P/E is considered undervalued.'],
['yld', 'Which companies should trade at a premium P/E to their peer group?',
 ['Those with higher growth potential or lesser risk', 'Those with lower growth potential or with higher risk', 'Those with the largest number of shares', 'Those with the highest face value'],
 'Growth and risk have to be considered with the multiple. Lower growth or higher risk deserves a discount.'],
['yld', 'Investors expect the EPS of the ongoing financial year to be unduly low. What may they do?',
 ['Compare stocks on the expected earnings of the next financial year', 'Stop using the P/E ratio for every company in that whole industry group', 'Use the face value in place of EPS', 'Use the EPS of ten years ago'],
 'Earnings are for a period while price is at a point in time, and investors look at future potential. If this year is abnormal, next year\'s expected earnings may be used. The choice needs judgement.'],
['yld', 'The PEG ratio is defined as:',
 ['(Price ÷ EPS) ÷ Growth rate', '(Price ÷ EPS) × Growth rate', '(EPS ÷ Price) ÷ Growth rate', 'Growth rate ÷ (Price ÷ EPS)'],
 'Growth adjusted P/E = P/E ÷ growth rate. A P/E of 12 with growth of 10% is a PEG of 1.2. It puts a number on the premium that a faster-growing company deserves, which is otherwise subjective.'],
['yld', 'As per the workbook, the term "PEG ratio" was coined by:',
 ['Peter Lynch', 'Warren Buffett', 'Seth Klarman', 'Charlie Munger'],
 'Peter Lynch, an investor and fund manager, believed a high P/E could sometimes be justified by high growth potential.'],
['yld', 'Peter Lynch stated that a business may be treated as undervalued if its PEG ratio is:',
 ['Less than 1', 'More than 1', 'Exactly 2', 'More than 10'],
 'A PEG below 1 means the P/E is lower than the growth rate. A PEG above 1 is seen as overvalued.'],
['yld', 'What did Peter Lynch warn about high growth?',
 ['A high growth regime may not continue for a very long time', 'High growth companies always pay high dividends to their holders', 'High growth always continues for ever', 'High growth companies never need capital'],
 'A high P/E can be justified by high growth potential, but investors should be cautious because such growth may not last.'],
['yld', 'A Ltd has EPS of Rs 10, a price of Rs 120 and expected growth of 10%. B Ltd has the same EPS, a price of Rs 140 and expected growth of 15%. What does the workbook conclude?',
 ['A looks better on P/E, but B looks better on the PEG ratio', 'B looks better on P/E, but A looks better on the PEG ratio', 'A looks better on both P/E and the PEG ratio', 'B looks better on both P/E and the PEG ratio'],
 'P/E: A 12 times, B 14 times, so A looks cheaper. PEG: A 12 ÷ 10 = 1.2, B 14 ÷ 15 = 0.93. Once growth is factored in, B appears the better investment.'],
// ---------- EV multiples
['ev', 'Why are EPS, and so the P/E and PEG ratios, affected by the capital structure of a business?',
 ['Common equity gets only what is left after all others are paid', 'Common equity is paid in full before lenders and preference holders', 'EPS is calculated before deducting interest', 'Capital structure decides the face value of a share'],
 'Equity has the residual interest. Interest on debt comes out before profit reaches equity, so the mix of debt and equity changes the EPS.'],
['ev', 'From whose perspective is a valuation ratio that is neutral to capital structure most suitable?',
 ['An acquirer or controlling shareholder, who can alter the capital structure', 'A retail investor, who has no major say on the capital structure of the company', 'A lender, who is paid a fixed rate of interest', 'An auditor, who checks the accounts'],
 'A retail investor may not have a major say on the capital structure, but a controlling shareholder can change it. So an acquirer wants a ratio that does not depend on it.'],
['ev', 'When a company is a potential acquisition target, it is more appropriate to value it on:',
 ['EV/EBIT or EV/EBITDA', 'Dividend yield or price to dividend', 'P/E or PEG ratio', 'Face value per share'],
 'Both ratios are neutral to capital structure, since EV counts debt and equity together and EBIT or EBITDA is profit before interest. P/E and PEG are built on EPS, which depends on the capital structure.'],
['ev', 'Which pairing of industry and preferred EV ratio does the workbook give?',
 ['Capital-intensive industries: EV/EBITDA. Other industries: EV/EBIT', 'Capital-intensive industries: EV/EBIT. Other industries: EV/EBITDA', 'Capital-intensive industries: P/E. Other industries: dividend yield', 'All industries: EV/Sales only'],
 'For capital-intensive industries it is preferable to use EV/EBITDA. For other industries, EV/EBIT is preferable.'],
['ev', 'Why is EV/EBITDA preferred over EV/EBIT for capital-intensive industries?',
 ['Historical cost of assets and depreciation methods differ between companies', 'Capital-intensive companies never charge any depreciation on plant and machinery', 'EBITDA is always lower than EBIT', 'EBIT cannot be calculated for them'],
 'Differences in the historical cost of assets and in the choice of depreciation method distort EBIT. EBITDA is taken before depreciation, so it avoids the problem.'],
['ev', 'When can the P/E, EV/EBITDA or EV/EBIT ratio NOT be applied?',
 ['When the underlying profit metric is negative', 'When the company is listed on more than one exchange', 'When the company has more than one product', 'When the company pays a dividend'],
 'A multiple of a loss has no meaning. In such cases the workbook turns to EV/Sales.'],
['ev', 'A company has only recently broken even. Why are its profit multiples not meaningful?',
 ['Its profit is far below its long-term potential, so the multiples are too high', 'Its profit is far above its long-term potential, so the multiples are far too low', 'Its sales are negative in the early years', 'Its debt is not disclosed until it makes profits'],
 'A tiny profit in the denominator makes P/E or EV/EBITDA look enormous. EV/Sales is likely to be more meaningful.'],
['ev', 'Why is EV/Sales usable when profit multiples are not?',
 ['Sales can never be negative', 'Sales are always equal to profit', 'Sales are not affected by competition', 'Sales are fixed by the regulator'],
 'A loss-making company still has positive sales, so the ratio can always be calculated.'],
['ev', 'EV/Sales is suitable only for companies that:',
 ['Are likely to turn profitable and sustain that profitability', 'Are certain to stay loss-making for the whole of their remaining life', 'Have no sales at all', 'Have already been liquidated'],
 'If no turnaround is likely in the foreseeable future, the ratio should not be used.'],
['ev', 'A company is loss-making and a turnaround is not likely in the foreseeable future. How should it be valued?',
 ['At liquidation value, as its "going concern" nature is doubtful', 'At a high EV/Sales multiple, as its sales are still a positive number', 'At the P/E ratio of the market leader', 'By the Gordon growth model'],
 'When the going concern nature of the company becomes doubtful, it has to be valued at liquidation value.'],
['ev', 'Enterprise value is defined in the workbook as:',
 ['Value of equity + Value of debt − Cash and cash equivalents', 'Value of equity − Value of debt + Cash and cash equivalents', 'Value of equity + Value of debt + Cash and cash equivalents', 'Value of debt − Value of equity − Cash and cash equivalents'],
 'EV is what it costs to take over the whole business: buy the equity, take on the debt, and get the cash that is in the business.'],
['ev', 'Company X is a cement maker with heavy plant and machinery and is a takeover target. Which multiple fits best, going by the workbook?',
 ['EV/EBITDA', 'Dividend yield', 'Price/Embedded value', 'PEG ratio'],
 'An acquisition target is valued on an EV multiple, and for a capital-intensive industry the workbook prefers EV/EBITDA.'],
// ---------- asset-based measures
['ast', 'In this chapter, ROE and ROCE are computed as:',
 ['ROE = Net profit ÷ Net worth, and ROCE = EBIT ÷ (Debt + Net worth)', 'ROE = EBIT ÷ Net worth, and ROCE = Net profit ÷ (Debt + Net worth)', 'ROE = Net profit ÷ Debt, and ROCE = EBIT ÷ Net worth', 'ROE = Dividend ÷ Price, and ROCE = EPS ÷ Price'],
 'ROE is the return on the book value of equity. ROCE is the return on the book value of equity along with debt.'],
['ast', 'Which is a correct formula for the price to book value ratio?',
 ['Market capitalisation ÷ Balance sheet value of equity', 'Balance sheet value of equity ÷ Market capitalisation', 'Market capitalisation ÷ Total assets', 'Enterprise value ÷ Net profit'],
 'P/B = market capitalisation ÷ balance sheet value of equity, or price per share ÷ book value per share. It shows how much is paid for a unit of the net assets, where P/E shows how much is paid for a unit of profit.'],
['ast', 'For which sector is the price to book value ratio preferred most?',
 ['The financial sector', 'The information technology sector', 'The steel sector', 'The hotel sector'],
 'Most assets of financial companies are monetary assets, so their book values closely reflect fair values. The book value numbers are reliable.'],
['ast', 'Why do balance sheet values of capital-intensive firms often not reflect fair value?',
 ['Because of historical cost accounting', 'Because they do not charge any depreciation', 'Because they hold only cash', 'Because they have no fixed assets'],
 'Plant bought years ago is carried at historical cost less depreciation, which may be far from its present worth.'],
['ast', 'Which important assets of service and technology firms find no place in the balance sheet?',
 ['Human capital and self-generated intellectual property', 'Computers, office furniture and all other office equipment', 'Cash and bank balances', 'Trade receivables'],
 'Their most important assets are people and internally created intellectual property, and neither is recorded. So P/B says little about them.'],
['ast', 'Why is book value of equity often used to arrive at a conservative value of equity?',
 ['Accounting methodologies follow the principle of conservatism', 'Book value is always higher than the market value of the equity', 'Book value includes all future profits', 'Book value is fixed by the stock exchange'],
 'Even though P/B may not be ideal for deriving fair value of non-financial companies, conservative accounting makes book value a cautious figure.'],
['ast', 'All else held constant, companies with a lower P/B are considered attractively valued. Which companies should still command a premium?',
 ['Those with a higher ROE, as equity is more efficiently employed', 'Those with a lower ROE, as their equity is cheaper for a new buyer', 'Those with more shares outstanding', 'Those with a higher face value'],
 'ROE goes with P/B. A company that earns more on its equity deserves a higher price for each rupee of book value.'],
['ast', 'AFB Finance has total equity of Rs 9,900 lakh, 50 lakh shares and a price of Rs 200. LKH Finance has equity of Rs 8,000 lakh, 50 lakh shares and a price of Rs 175. Which is less expensive on P/B?',
 ['AFB Finance, at 1.01 times against 1.09 times', 'LKH Finance, at 1.01 times against 1.09 times', 'AFB Finance, at 1.09 times against 1.01 times', 'LKH Finance, as its share price is lower'],
 'BVPS: AFB 9,900 ÷ 50 = Rs 198, LKH 8,000 ÷ 50 = Rs 160. P/B: AFB 200 ÷ 198 = 1.01, LKH 175 ÷ 160 = 1.09. A lower share price does not mean a cheaper share.'],
['ast', 'An industry is fragmented and a few outlier companies have very high multiples. What should the analyst do before comparing a company with the industry?',
 ['Check both the mean and the median multiple of the industry', 'Use only the mean, since it takes every company into account', 'Use only the highest multiple in the industry', 'Avoid comparing with the industry at all'],
 'In practice a company is compared with the industry average, not with one peer. But outliers can pull the mean up while most firms hover around the median, so verify both.'],
['ast', 'The EV to capital employed ratio is:',
 ['Enterprise value ÷ (Total equity + Total debt)', '(Total equity + Total debt) ÷ Enterprise value', 'Enterprise value ÷ Net profit', 'Market capitalisation ÷ Total debt'],
 'Capital employed is the book value of equity plus debt. The ratio shows how many times that book capital the buyer pays. It is read along with ROCE.'],
['ast', 'A business has net worth of Rs 1,00,000, debt of Rs 1,00,000, market capitalisation of Rs 5,00,000, no cash and a ROCE of 45%. What return does an investor paying the EV earn on the money paid?',
 ['15%', '45%', '22.5%', '135%'],
 'Capital employed = 2,00,000. EV = 5,00,000 + 1,00,000 = 6,00,000, which is 3 times capital employed. The return is 45% ÷ 3 = 15%.'],
['ast', 'In the same workbook example (ROCE 45%, capital employed Rs 2,00,000), an investor wants at least 20% on capital. What is the most the investor would pay as EV?',
 ['2.25 times capital employed, Rs 4,50,000', '3 times capital employed, Rs 6,00,000', '0.44 times capital employed, Rs 88,889', '4.5 times capital employed, Rs 9,00,000'],
 'Maximum multiple = 45 ÷ 20 = 2.25 times. 2.25 × 2,00,000 = Rs 4,50,000.'],
['ast', 'Net asset value (NAV) of equity is:',
 ['The market value of an entity\'s assets minus the value of its liabilities', 'The market capitalisation of the entity minus the book value of its equity', 'The book value of an entity\'s assets minus its share capital', 'The face value of shares plus the share premium'],
 'NAV may be shown for the total equity, or divided by the number of outstanding shares to give NAV per share.'],
['ast', 'How is NAV different from the book value or net worth of equity?',
 ['NAV uses the market value of assets, not their book value', 'NAV uses the face value of shares, not their market price', 'NAV ignores all the liabilities of the entity', 'NAV is always lower than the book value'],
 'Book value takes assets at balance sheet figures. NAV takes them at market value.'],
['ast', 'The NAV approach is used in businesses that are extremely asset oriented, such as:',
 ['Real estate, shipping and aviation', 'Life insurance, broking and asset management', 'Software, consulting and advertising', 'FMCG, retail and restaurants'],
 'In these businesses the value lies in land, ships and aircraft, which have observable market values.'],
['ast', 'Price/Embedded value is a metric used specifically for:',
 ['Life insurance business', 'Steel plants out of operation', 'E-commerce start-ups', 'Shipping companies'],
 'Embedded value is a critical metric for life insurers, so analysts prefer this ratio for them.'],
['ast', 'Embedded value of a life insurer refers to:',
 ['The present value of probability-adjusted net future cash flows from policies now in force', 'The total premium collected on all policies in the current year, less the claims paid in the year', 'The face value of all the policies ever sold', 'The market value of the insurer\'s office buildings'],
 'It covers only the policies that are currently in force, and the cash flows are adjusted for probability.'],
['ast', 'Adjusted book value (ABV), which the workbook applies to value NBFCs, differs from book value because it:',
 ['Uses fair values and factors in off balance sheet items as well', 'Adds the profits that are expected over the next ten years as well', 'Leaves out all the liabilities of the company', 'Uses the face value of the shares only'],
 'ABV is the fair value of assets minus the fair value of liabilities. Compared with book value, it factors in off balance sheet items as well.'],
['ast', 'A large steel plant is currently out of operation. Which metric does the workbook suggest?',
 ['EV/Capacity, valuing it on its production capacity', 'Dividend yield, valuing it on the dividend of this year', 'P/E, valuing it on this year\'s earnings', 'PEG, valuing it on this year\'s growth'],
 'When financial metrics do not reflect potential value, as with start-ups or special situations, operating metrics take their place. An e-commerce start-up can be valued on users or transactions in the same way.'],
// ---------- peers, deals, SOTP, new age
['rel', 'Which everyday example does the workbook use to explain relative valuation?',
 ['Pricing an apartment from the prices of comparable apartments in the locality', 'Pricing a gold ornament from the cost of mining and refining the gold that is in it', 'Pricing a car from the cost of its parts', 'Pricing a bond from its coupons'],
 'The price of comparable apartments becomes your indicative value for negotiation. Relative valuation is intuitive in this way.'],
['rel', 'What is an advantage of relative valuation?',
 ['It is a quick estimate that needs limited computations and assumptions', 'It needs detailed forecasts of cash flows for at least twenty years ahead', 'It gives a precise value that never changes', 'It is free from the mood of the market'],
 'It is highly useful and quick, with limited computation and few assumptions.'],
['rel', 'What is a weakness of relative valuation?',
 ['It reflects the current market mood, which may be too optimistic or pessimistic', 'It needs a detailed forecast of free cash flows and of the weighted cost of capital', 'It can be used only for bonds', 'It ignores the prices of similar assets'],
 'If the whole market is over-priced, comparables are over-priced too. So the workbook advises using parameters such as the maximum, minimum and average.'],
['rel', 'Comparables that come from the stock market are called:',
 ['Trading multiples', 'Transaction multiples', 'Terminal multiples', 'Capacity multiples'],
 'Trading multiples are based on the prices at which shares of comparable companies trade. Transaction multiples come from similar deals completed in the recent past.'],
['rel', 'Why does the workbook call transaction multiples more relevant than trading multiples?',
 ['They show that some entity was willing to acquire the asset at that specific value', 'They are published every trading day by the stock exchange for each of the listed companies', 'They change every second with the market', 'They ignore the price actually paid'],
 'A completed deal represents the real willingness of an entity to acquire the asset at that value, so it is relatively more authentic than traded prices.'],
['rel', 'Sum-of-the-parts valuation is the best way to value:',
 ['A company that operates a bundle of different businesses under one umbrella', 'A company that has only one product and sells it in only one market segment', 'A company that has no assets', 'A company that has been delisted'],
 'Each business is valued separately and the values are added.'],
['rel', 'Which companies does the workbook name as examples for sum-of-the-parts valuation?',
 ['ITC and L&T', 'Alphabet and Facebook', 'Colgate Palmolive and Britannia', 'Zomato and LinkedIn'],
 'ITC, L&T and other corporations have different businesses under one umbrella.'],
['rel', 'In a sum-of-the-parts valuation, each business vertical of a conglomerate is:',
 ['Treated as an independent business, valued on earnings and assets, and then added up', 'Valued at the same multiple as the largest vertical, whatever its own industry may be', 'Valued only at its cost of construction', 'Ignored unless it is the largest vertical'],
 'Each vertical is valued by the methods of this chapter that suit it. A simple summation then gives the value of the total business.'],
['rel', 'Which set of parameters do people use in the new age economy to justify valuations?',
 ['Eyeballs, page reviews, footfall, ARPU and number of users', 'Coupons, redemption value and the yield to maturity of bonds', 'Plant capacity, ore reserves and freight rates', 'Face value, share premium and reserves'],
 'These are the new parameters or "language" named in the workbook for e-commerce and tech companies.'],
['rel', 'What, as Buffett would state, must new age metrics such as eyeballs and users ultimately do?',
 ['Translate into profits for owners at some point in time', 'Translate into a higher face value for each share in issue', 'Translate into a larger number of employees', 'Translate into more office space'],
 'If there is no visibility of profits, the valuation rests only on a story.'],
['rel', 'If there is no visibility of profits, how long do exorbitant new age valuations last, as per the workbook?',
 ['As long as there is a storyline, people believe it and a next buyer is available', 'Until the company declares its first dividend to all of its equity shareholders', 'For ever, since users can only increase', 'Until the company completes ten years'],
 'In the absence of these, such valuations "fall like a pack of cards".'],
['rel', 'Which period does the workbook cite as an example of story-based valuations collapsing?',
 ['The .com boom of 2000–2001', 'The global financial crisis of 2008', 'The pandemic of 2020', 'The securities scam of 1992'],
 '"We have seen that during the .com boom in 2000–2001."'],
// ---------- objectivity and important considerations
['obj', 'Is valuation objective, as per the workbook?',
 ['No. It is very subjective, as the inputs have no generally accepted standards', 'Yes. Every trained valuer reaches the same number from the same set of accounts', 'Yes. The regulator prescribes all the inputs', 'No. It is not based on any numbers at all'],
 'So many computations make it appear objective, but the inputs required by the various methods are quite subjective.'],
['obj', 'What does the workbook mean by "valuation is not timeless"?',
 ['It can change dramatically if the circumstances of the business change', 'It must always be completed within a single working day by the valuer', 'It never changes once it is done', 'It applies only to old companies'],
 'A valuation is true only for the circumstances in which it was made.'],
['obj', 'A valuer uses a very complicated quantitative model. What does this mean, as per the workbook?',
 ['Only a false impression of preciseness, not a precise valuation', 'A valuation that the regulators are bound to accept without question', 'A valuation that is exact to the last rupee', 'A valuation that needs no assumptions'],
 'There is no precise estimate of value. Complicated models need not mean the valuation is precise.'],
['obj', 'When does the book value (BV) of shares become very important?',
 ['When the earning power of the business is low', 'When the earning power of the business is very high', 'When the company has no assets', 'When the share is newly listed'],
 'If earning power is high, book value could be less important. If earning power is low, book value becomes very important.'],
['obj', 'Why must the entire business be valued in order to value a share?',
 ['A share reflects part ownership in the business', 'A share is valued only on the face value printed on it', 'A share is a loan given to the business', 'A share has a fixed redemption value'],
 'The share is a slice of the whole. Its value follows from the value of the entire business.'],
['obj', 'For a private owner, the true value of the firm is:',
 ['Enterprise value, not market capitalisation', 'Market capitalisation, not enterprise value', 'Face value of the shares', 'Total revenue of the year'],
 'Someone who takes over the whole firm also takes on its debt and gets its cash. EV captures this, market capitalisation does not.'],
['obj', 'Why may the P/E of a leveraged firm be deceptive?',
 ['It does not show the debt that the business carries', 'It is always higher than the P/E of a firm with no debt', 'It is calculated before interest is paid', 'It cannot be calculated for a firm with debt'],
 'The workbook says to look at the debt levels in the business. Two firms with the same P/E can carry very different debt.'],
['obj', 'Which numbers should the analyst look at, as per the considerations in the workbook?',
 ['The consolidated numbers, not just the standalone numbers', 'The numbers of the largest subsidiary, and nothing else at all', 'The standalone numbers only', 'The numbers given in advertisements'],
 'The group as a whole creates the value, so consolidated numbers matter.'],
['obj', 'Why does the workbook say to focus on ROE and not EPS?',
 ['EPS does not account for retained earnings', 'EPS is not disclosed by most listed companies', 'ROE is not affected by profits', 'ROE is the same for all companies'],
 'EPS can grow simply because profits are retained and reinvested. ROE measures profit against the equity, including retained earnings, that was used to earn it.'],
['obj', 'What does the workbook say about leverage and ROE?',
 ['Leverage improves ROE, but excessive leverage is risky', 'Leverage removes all the risk from the business over time', 'Leverage always reduces ROE', 'Leverage has no effect on ROE'],
 'Debt can lift the return on equity, but too much of it puts the business at risk.'],
['obj', 'How should the analyst differentiate between ROCE and ROE?',
 ['ROCE reflects the true return on capital, while ROE could be manipulated by high leverage', 'ROE reflects the true return on capital, while ROCE could be manipulated by high leverage', 'Both are always equal, so either can be used', 'Neither is of any use in valuation'],
 'ROCE measures the return on all capital, debt and equity. ROE can be pushed up by taking more debt.'],
['obj', 'A company shows a ROE far higher than its ROCE. What should this trigger?',
 ['An investigation, since the two should be closely knit', 'No action at all, since this is the case for every company', 'An immediate buy recommendation', 'A switch to the cost based approach'],
 'ROCE and ROE should be closely knit. Any wide variation should trigger investigations: usually into leverage.'],
['obj', 'Match each business with the metric the workbook suggests: a life insurer, a real estate company and a loss-making company expected to turn profitable.',
 ['Price/Embedded value, net asset value and EV/Sales', 'EV/Sales, Price/Embedded value and net asset value', 'Net asset value, EV/Sales and Price/Embedded value', 'P/E ratio, P/E ratio and P/E ratio'],
 'Life insurers: Price/Embedded value. Asset oriented businesses such as real estate: NAV. Loss-making but likely to turn profitable: EV/Sales.'],
],
cases: [
{ id: 'A', t: 'yld',
  text: '<p><b>Workbook case study, first part.</b> You have the financial summary of two companies, with one year of historical data and one year of estimates (E).</p>' + WB,
  qs: [
  ['The PE ratio of Company B is higher than that of Company A. Which of these is a plausible reason to justify the higher PE ratio of Company B?', ['B\'s EPS is growing faster than A\'s, and higher growth justifies a higher PE', 'B is the relatively smaller company, and a smaller base justifies a higher PE', 'B has high financial leverage, which justifies a higher PE ratio', 'None of these statements is true'],
   'EPS growth for 2XX9: A = 19.5 ÷ 17.0 − 1 = 14.7%. B = 32.2 ÷ 26.8 − 1 = 20.1%. Companies with higher growth potential should trade at a premium. Small size or high leverage does not justify a higher PE. The workbook marks this option.'],
  ['Which of the two companies appears cheaper on the PEG ratio? Use the expected growth rate for 2XX9.', ['Company B, as its PEG ratio is 0.91x against 1.05x for Company A', 'Company A, as its PEG ratio is 1.05x against 0.91x for Company B', 'Company A, as its PEG ratio is 2.91x against 1.07x for Company B', 'Company B, as its PEG ratio is 1.07x against 2.91x for Company A'],
   'PEG = PE on 2XX9 earnings ÷ growth in EPS. A: 15.4 ÷ 14.7 = 1.05. B: 18.2 ÷ 20.1 = about 0.9, printed as 0.91 in the workbook. The lower PEG is the cheaper share, so B, although its PE is higher.'],
  ['Which is closest to the market value of equity (market capitalisation) of Company A in 2XX9?', ['Rs 42,600 lakh', 'Rs 3,046 lakh', 'Rs 30,000 lakh', 'None of these'],
   'PE = market capitalisation ÷ net profit. So market capitalisation = 15.4 × 2,763.1 = about Rs 42,552 lakh, closest to Rs 42,600 lakh. Rs 3,046 lakh is the book value of equity, not the market value.'],
  ['The market cap of Company B based on its last traded price is Rs 36,000 lakh. Which is closest to its EV/EBITDA on the forecast for 2XX9?', ['9.54x', '9.14x', '8.74x', '8.17x'],
   'EV = market cap + debt − cash = 36,000 + 1,626.8 − 57.0 = 37,569.8. EV/EBITDA = 37,569.8 ÷ 3,938.8 = 9.54. The 9.14 is market cap ÷ EBITDA, without the debt. The workbook prints "Rs 36,000 crores" here, a slip: the table is in Rs lakh.']]},
{ id: 'B', t: 'ev',
  text: '<p><b>Workbook case study, second part.</b> The same two companies. The first two questions are from the workbook, and the last two are extra practice on the same table.</p>' + WB,
  qs: [
  ['The average PE ratio of peers in the industry is 16x on 2XX9 earnings. The analyst believes Company B deserves to trade at a 20% premium to its peers because of its low risk and high growth potential. Which is closest to the fair price of its share?', ['Rs 617.8', 'Rs 514.8', 'Rs 428.7', 'Rs 643.6'],
   'Fair PE = 16 × 1.20 = 19.2 times. Fair price = 19.2 × EPS of 32.2 = about Rs 618, closest to Rs 617.8. Rs 514.8 is 16 times the EPS, with no premium.'],
  ['The analysts\' estimate of the fair EV/EBITDA multiple for Company A is 8.5x. Which is closest to the fair value of the company\'s equity in 2XX9?', ['Rs 38,943 lakh', 'Rs 40,415 lakh', 'Rs 41,886 lakh', 'Rs 42,224 lakh'],
   'Fair EV = 8.5 × 4,754.6 = 40,414.1. Equity = EV − debt + cash = 40,414.1 − 1,640.5 + 169.0 = Rs 38,942.6 lakh. Rs 40,415 lakh is the EV itself, and Rs 41,886 lakh adds the debt and deducts the cash.'],
  ['What is the earnings yield of Company A on its 2XX9 earnings?', ['About 6.5%', 'About 5.6%', 'About 15.4%', 'About 5.5%'],
   'Earnings yield is the reciprocal of the PE ratio: 1 ÷ 15.4 = 6.5%. The 5.6% uses the 2XX8 PE of 17.7.'],
  ['With a market cap of Rs 36,000 lakh, which is closest to the price to book value ratio of Company B on its 2XX9 balance sheet?', ['14.8 times', '8.9 times', '16.4 times', '22.1 times'],
   'P/B = market capitalisation ÷ balance sheet value of equity = 36,000 ÷ 2,440.2 = 14.8 times. Dividing by total assets gives 8.9, and by the 2XX8 equity gives 16.4.']]},
{ id: 'C', t: 'wacc',
  text: '<p><b>Case study.</b> An analyst is valuing Orbit Pumps Ltd by the FCFF method.</p><p>The risk-free rate is 5%, the return expected on the market portfolio is 11% and the beta of the share is 1.5. The company borrows at 8% and pays tax at 25%. Its capital is 50% equity and 50% debt.</p><p>FCFF is expected to be Rs 110 crore at the end of year 1 and Rs 121 crore at the end of year 2. From year 3, FCFF is expected to grow at 5% a year for ever.</p>',
  qs: [
  ['What is the cost of equity under the CAPM?', ['14%', '21.5%', '11%', '9%'],
   'Ke = Rf + β × (Rm − Rf) = 5% + 1.5 × (11% − 5%) = 5% + 9% = 14%. The 9% is only the equity risk premium, and 21.5% multiplies beta by the whole market return.'],
  ['What is the WACC?', ['10%', '11%', '8.25%', '7%'],
   'WACC = Ke × We + Kd × (1 − tax) × Wd = 14% × 0.5 + 8% × 0.75 × 0.5 = 7% + 3% = 10%. Leaving out the tax adjustment gives 11%.'],
  ['What is the terminal value at the end of year 2, using the perpetual growth model?', ['Rs 2,541 crore', 'Rs 2,420 crore', 'Rs 1,270.5 crore', 'Rs 2,100 crore'],
   'FCFF of year 3 = 121 × 1.05 = 127.05. Terminal value = 127.05 ÷ (10% − 5%) = Rs 2,541 crore. Rs 2,420 crore forgets to grow the cash flow by one year. Rs 2,100 crore is the present value of the terminal value.'],
  ['What is the value of the firm today?', ['Rs 2,300 crore', 'Rs 2,741 crore', 'Rs 2,772 crore', 'Rs 200 crore'],
   'PV of year 1 = 110 ÷ 1.10 = 100. PV of year 2 = 121 ÷ 1.21 = 100. PV of terminal value = 2,541 ÷ 1.21 = 2,100. Total = Rs 2,300 crore. The terminal value has to be discounted to the present as well: adding it undiscounted gives the wrong Rs 2,741 crore.']]},
{ id: 'D', t: 'yld',
  text: '<p><b>Case study.</b> Two packaged food companies are being compared.</p>' + tbl(['Per share, Rs', 'Kavi Foods', 'Neel Foods'], [['Market price', '276', '480'], ['EPS, last year', '20', '24'], ['EPS, expected next year', '23', '30'], ['Dividend, last year', '6.90', '4.80']]),
  qs: [
  ['What is the dividend yield of Kavi Foods?', ['2.5%', '7.25%', '34.5%', '40%'],
   'Dividend yield = DPS ÷ price = 6.90 ÷ 276 = 2.5%. The 7.25% is the earnings yield (20 ÷ 276), and 34.5% is the share of EPS paid out (6.90 ÷ 20).'],
  ['What is the earnings yield of Neel Foods on last year\'s EPS?', ['5%', '6.25%', '20%', '1%'],
   'Earnings yield = EPS ÷ price = 24 ÷ 480 = 5%. It is the reciprocal of the P/E of 20 times. The 1% is the dividend yield.'],
  ['What is the forward P/E ratio of Kavi Foods?', ['12 times', '13.8 times', '40 times', '0.8 times'],
   'Forward P/E uses the forecasted EPS: 276 ÷ 23 = 12 times. The 13.8 times uses last year\'s EPS, and 40 times is the price to dividend ratio.'],
  ['Using the forward P/E and the expected growth in EPS, which company is cheaper on the PEG ratio?', ['Neel Foods, with a PEG of 0.64 against 0.80 for Kavi Foods', 'Kavi Foods, with a PEG of 0.64 against 0.80 for Neel Foods', 'Kavi Foods, since a forward P/E of 12 is always better than 16', 'Neither, since both companies have a PEG of exactly 1'],
   'Growth: Kavi 23 ÷ 20 − 1 = 15%, Neel 30 ÷ 24 − 1 = 25%. Forward P/E: Kavi 12, Neel 480 ÷ 30 = 16. PEG: Kavi 12 ÷ 15 = 0.80, Neel 16 ÷ 25 = 0.64. Neel has the higher P/E but is cheaper once growth is factored in.']]},
{ id: 'E', t: 'ast',
  text: '<p><b>Case study.</b> Sagar Finance Ltd is a lender. It has 4 crore shares of face value Rs 10. Its balance sheet shows, in Rs crore: share capital 40, share premium 160, reserves and surplus 400. Net profit for the year is Rs 90 crore. The share trades at Rs 180.</p><p>The industry is fragmented. The mean P/B of its listed lenders is 2.4 times and the median is 1.5 times. Two very large lenders trade above 6 times.</p>',
  qs: [
  ['What is the book value per share of Sagar Finance?', ['Rs 150', 'Rs 50', 'Rs 10', 'Rs 100'],
   'Total equity = 40 + 160 + 400 = Rs 600 crore. BVPS = 600 ÷ 4 = Rs 150. Leaving out reserves gives Rs 50, and Rs 10 is only the face value.'],
  ['What is its price to book value ratio?', ['1.2 times', '3.6 times', '18 times', '0.83 times'],
   'P/B = price ÷ BVPS = 180 ÷ 150 = 1.2 times.'],
  ['Why is P/B a preferred ratio for a company like Sagar Finance?', ['Most of its assets are monetary, so book value is close to fair value', 'Its main assets are human capital and patents, which are in the books', 'Its plant is carried at historical cost, which equals fair value', 'It makes losses, so no other ratio can be calculated for it'],
   'P/B is preferred for the financial sector because the book value numbers are reliable: most assets of financial companies are monetary assets.'],
  ['How should the analyst read the industry P/B figures before comparing Sagar with them?', ['Check both mean and median, as outliers have pulled the mean up', 'Use only the mean of 2.4, as it covers every company', 'Use only the two largest lenders, as they lead the industry', 'Ignore the industry and compare with one peer only'],
   'In a fragmented industry, outlier players can pull the mean up while most firms hover around the median. Sagar at 1.2 times is far below the mean of 2.4 but much closer to the median of 1.5.']]},
{ id: 'F', t: 'rel',
  text: '<p><b>Case study.</b> Trishul Group runs three businesses under one listed company. An analyst values each one separately on EV/EBITDA.</p>' + tbl(['Business', 'EBITDA, Rs crore', 'Multiple used'], [['Cement', '400', '8 times'], ['Consumer goods', '300', '15 times'], ['Hotels', '100', '12 times']]) + '<p>The group has debt of Rs 1,900 crore, cash of Rs 500 crore and 25 crore shares. The hotel multiple comes from the recent acquisition of a hotel chain. The other two come from the stock prices of listed peers.</p>',
  qs: [
  ['What is this method of valuing the group called?', ['Sum-of-the-parts valuation', 'Risk neutral valuation', 'Cost based valuation', 'Dividend discount model'],
   'Several businesses under one umbrella are best valued separately and then added up. The workbook\'s examples are ITC and L&T.'],
  ['What is the enterprise value of the whole group?', ['Rs 8,900 crore', 'Rs 12,000 crore', 'Rs 6,400 crore', 'Rs 9,333 crore'],
   'Cement 400 × 8 = 3,200. Consumer goods 300 × 15 = 4,500. Hotels 100 × 12 = 1,200. Simple summation: Rs 8,900 crore. Applying one multiple to the total EBITDA of 800 is not sum-of-the-parts.'],
  ['What is the value of equity per share?', ['Rs 300', 'Rs 356', 'Rs 412', 'Rs 280'],
   'Equity = EV − debt + cash = 8,900 − 1,900 + 500 = Rs 7,500 crore. Per share = 7,500 ÷ 25 = Rs 300. Rs 356 is the enterprise value per share, with neither adjustment made, and Rs 280 forgets to add the cash.'],
  ['What kind of multiple is the one used for the hotel business?', ['A transaction multiple', 'A trading multiple', 'A terminal multiple', 'A dividend multiple'],
   'Multiples from similar deals completed in the recent past are transaction multiples. Those from stock market prices are trading multiples. The workbook calls transaction multiples relatively more authentic.']]},
{ id: 'G', t: 'ast',
  text: '<p><b>Case study.</b> An investor is thinking of buying the whole of Dhruv Engineering Ltd. In Rs crore: net worth 300, debt 200, cash and cash equivalents nil, EBIT 180. Its market capitalisation is Rs 1,300 crore.</p>',
  qs: [
  ['What is the enterprise value?', ['Rs 1,500 crore', 'Rs 1,300 crore', 'Rs 1,100 crore', 'Rs 500 crore'],
   'EV = value of equity + value of debt − cash = 1,300 + 200 − 0 = Rs 1,500 crore. Rs 500 crore is the capital employed at book value.'],
  ['What is the EV to capital employed ratio?', ['3 times', '2.6 times', '5 times', '7.5 times'],
   'Capital employed = total equity + total debt = 300 + 200 = 500. EV ÷ capital employed = 1,500 ÷ 500 = 3 times.'],
  ['What return would the investor earn on the money paid, if the whole business is bought at this EV?', ['12%', '36%', '108%', '60%'],
   'ROCE = EBIT ÷ capital employed = 180 ÷ 500 = 36%. The investor pays 3 times the capital employed, so the return on the money paid is 36% ÷ 3 = 12%. Check: 180 ÷ 1,500 = 12%.'],
  ['The investor wants a return of at least 15% on the money paid. What is the highest EV the investor should pay?', ['Rs 1,200 crore', 'Rs 1,500 crore', 'Rs 750 crore', 'Rs 208 crore'],
   'Maximum multiple = ROCE ÷ required return = 36 ÷ 15 = 2.4 times. 2.4 × 500 = Rs 1,200 crore. Check: 180 ÷ 1,200 = 15%.']]},
],
gens: [
{ t: 'dcf', f() { // bond value against face value
  const c = rnd(6, 11), d = oneOf([-2, -1, 0, 1, 2]), r = c + d, F = oneOf([1000, 10000, 100000]), n = oneOf([5, 7, 10]), ans = d > 0 ? 'Less than' : d < 0 ? 'More than' : 'Equal to';
  return { q: `A bond with a face value of ${rs(F)} pays a coupon of ${c}% a year and is redeemed at face value after ${n} years. Investors now expect a return of ${r}% on bonds of this maturity and credit quality. The value of the bond today is:`,
    o: u4([`${ans} ${rs(F)}`, `Less than ${rs(F)}`, `More than ${rs(F)}`, `Equal to ${rs(F)}`, `Exactly ${rs(F * c / 100 * n)}, the total of its coupons`]),
    ex: `The value is the present value of the coupons and the redemption amount, discounted at ${r}%. ${d == 0 ? 'The coupon rate and the discount rate are the same, so the value equals the face value.' : d > 0 ? `The discount rate of ${r}% is higher than the coupon of ${c}%, so the value is less than the face value.` : `The discount rate of ${r}% is lower than the coupon of ${c}%, so the value is more than the face value.`}` } } },
{ t: 'dcf', f() { // present value of one future amount
  const r = oneOf([10, 20, 25]), n = rnd(1, 3), PV = rnd(1, 12) * 8000, k = 1 + r / 100, FV = Math.round(PV * k ** n);
  return { q: `An investment will pay ${rs(FV)} at the end of ${n} year${n > 1 ? 's' : ''} and nothing else. Investors expect a return of ${r}% a year. What is its present value?`,
    o: u4([rs(PV), rs(r2(FV / (1 + r * n / 100))), rs(r2(FV * (1 - r * n / 100))), rs(r2(FV / k)), rs(r2(FV * k ** n)), rs(r2(FV / k ** (n + 1)))]),
    ex: `Present value = future amount ÷ (1 + rate), once for each year = ${nf(FV)}${(' ÷ ' + k.toFixed(2)).repeat(n)} = ${rs(PV)}. Check: ${rs(PV)} growing at ${r}% for ${n} year${n > 1 ? 's' : ''} becomes ${rs(FV)}.` } } },
{ t: 'dcf', f() { // present value of two cash flows
  const r = oneOf([10, 20]), k = 1 + r / 100, a = rnd(1, 9), b = rnd(1, 9), C1 = Math.round(1000 * a * k), C2 = Math.round(1000 * b * k * k), PV = 1000 * (a + b);
  return { q: `An asset will pay ${rs(C1)} at the end of year 1 and ${rs(C2)} at the end of year 2, and nothing after that. Investors expect a return of ${r}% a year. By the discounted cash flow method, what is the asset worth today?`,
    o: [rs(PV), rs(C1 + C2), rs(r2((C1 + C2) / k)), rs(r2((C1 + C2) / k / k))],
    ex: `Each cash flow is discounted for its own number of years. Year 1: ${nf(C1)} ÷ ${k.toFixed(2)} = ${nf(1000 * a)}. Year 2: ${nf(C2)} ÷ ${k.toFixed(2)} ÷ ${k.toFixed(2)} = ${nf(1000 * b)}. Value today = ${rs(PV)}.` } } },
{ t: 'dcf', f() { // Gordon growth, next dividend given
  const s = oneOf([4, 5, 8, 10]), g = rnd(3, 8), k = g + s, D = rnd(2, 15), P = r2(D / s * 100);
  return { q: `A company is expected to pay a dividend of ${rs(D)} a share at the end of this year. The dividend is expected to grow at ${g}% a year for ever, and the cost of equity is ${k}%. What is the fair value of the share under the Gordon growth model?`,
    o: u4([rs(P), rs(r2(D / k * 100)), rs(r2(D / (k + g) * 100)), rs(r2(D * (1 + g / 100) / s * 100)), rs(r2(D / g * 100))]),
    ex: `P = D1 ÷ (k − g) = ${D} ÷ (${k}% − ${g}%) = ${D} ÷ ${s}% = ${rs(P)}. The dividend given is already D1, the one expected at the end of the year, so it is not grown again.` } } },
{ t: 'dcf', f() { // Gordon growth, last dividend given
  const s = oneOf([4, 5, 8, 10]), g = oneOf([4, 5, 6, 8, 10]), k = g + s, D0 = oneOf([5, 10, 20, 25, 40, 50]), D1 = r2(D0 * (100 + g) / 100), P = r2(D1 / s * 100);
  return { q: `A company has just paid a dividend of ${rs(D0)} a share. Dividends are expected to grow at ${g}% a year for ever, and the cost of equity is ${k}%. What is the fair value of the share under the Gordon growth model?`,
    o: u4([rs(P), rs(r2(D0 / s * 100)), rs(r2(D1 / k * 100)), rs(r2(D0 / k * 100)), rs(r2(D1 / (k + g) * 100))]),
    ex: `The formula needs D1, the next dividend: ${nf(D0)} × (1 + ${g}%) = ${rs(D1)}. P = D1 ÷ (k − g) = ${nf(D1)} ÷ (${k}% − ${g}%) = ${nf(D1)} ÷ ${s}% = ${rs(P)}. Using the dividend just paid gives the wrong ${rs(r2(D0 / s * 100))}.` } } },
{ t: 'dcf', f() { // return implied by the Gordon growth model
  let y, g; do { y = rnd(2, 6); g = rnd(4, 9) } while (y == g);
  const P = oneOf([50, 100, 150, 200, 250, 400]), D = r2(P * y / 100);
  return { q: `A share trades at ${rs(P)}. The dividend expected at the end of this year is ${rs(D)}, and dividends are expected to grow at ${g}% a year for ever. If this price is the fair value under the Gordon growth model, what cost of equity does it imply?`,
    o: u4([pn(y + g), pn(y), pn(g), pn(y + 2 * g), pn(2 * y + g)]),
    ex: `P = D1 ÷ (k − g), so k − g = D1 ÷ P = ${nf(D)} ÷ ${nf(P)} = ${y}%. Then k = ${y}% + ${g}% = ${y + g}%. Check: ${nf(D)} ÷ (${y + g}% − ${g}%) = ${rs(P)}.` } } },
{ t: 'fcf', f() { // FCFE, the workbook's four lines
  let O, C, I, B, F; do { O = rnd(20, 90) * 10; C = rnd(5, 30) * 10; I = rnd(2, 12) * 5; B = oneOf([-1, 1]) * rnd(2, 15) * 10; F = O - C - I + B } while (F <= 0);
  return { q: `From a company's cash flow statement, in Rs crore: operating cash flow ${nf(O)}, capital expenditure ${nf(C)} and interest payments ${nf(I)}. During the year it ${B > 0 ? `took net new borrowings of ${nf(B)}` : `made net repayments of debt of ${nf(-B)}`}. Using the workbook's method, what is the free cash flow to equity?`,
    o: u4([cr(F), cr(O - C - I - B), cr(O - C + B), cr(O - C - I), cr(O - C), cr(O + C + I + Math.abs(B))]),
    ex: `FCFE = operating cash flow − capital expenditure − interest payments ${B > 0 ? '+ net borrowings' : '− net repayments'} = ${nf(O)} − ${nf(C)} − ${nf(I)} ${B > 0 ? '+' : '−'} ${nf(Math.abs(B))} = ${cr(F)}. ${B > 0 ? 'New borrowing brings in cash for equity holders, so it is added.' : 'Repaying debt uses cash, so it is deducted.'}` } } },
{ t: 'fcf', f() { // FCFF, the workbook's table
  let O, C, I, t, S, F; do { O = rnd(20, 90) * 10; C = rnd(5, 30) * 10; I = rnd(2, 10) * 20; t = oneOf([25, 30]); S = I * t / 100; F = O - C - S } while (F <= 0);
  return { q: `From a company's cash flow statement, in Rs crore: operating cash flow ${nf(O)}, capital expenditure ${nf(C)} and interest payments ${nf(I)}. The tax rate is ${t}%. Using the workbook's table, what is the free cash flow to the firm?`,
    o: u4([cr(F), cr(O - C), cr(O - C - I), cr(O - C + S), cr(O - C - I + S)]),
    ex: `Tax benefit on interest payments = ${nf(I)} × ${t}% = ${nf(S)}. FCFF = operating cash flow − capital expenditure − tax benefit on interest = ${nf(O)} − ${nf(C)} − ${nf(S)} = ${cr(F)}. Deducting the whole interest of ${nf(I)} is a step of the FCFE calculation, not of FCFF.` } } },
{ t: 'fcf', f() { // FCFF, indirect method
  let E, t, D, W, C, N, F; do { E = rnd(10, 50) * 20; t = oneOf([25, 30]); D = rnd(3, 15) * 10; W = oneOf([-1, 1]) * rnd(1, 8) * 10; C = rnd(5, 25) * 10; N = E * (100 - t) / 100; F = N + D - W - C } while (F <= 0);
  return { q: `A company has EBIT of ${cr(E)} and pays tax at ${t}%. Depreciation is ${cr(D)} and capital expenditure is ${cr(C)}. Its non-cash working capital ${W > 0 ? 'increased' : 'decreased'} by ${cr(Math.abs(W))} during the year. Using the indirect method, what is the FCFF?`,
    o: u4([cr(F), cr(E + D - W - C), cr(N + D + W - C), cr(N - D - W - C), cr(N + D - C), cr(E * t / 100 + D - W - C)]),
    ex: `EBIT × (1 − tax rate) = ${nf(E)} × ${100 - t}% = ${nf(N)}. Add depreciation of ${nf(D)}, ${W > 0 ? 'deduct the increase' : 'add the decrease'} in working capital of ${nf(Math.abs(W))}, and deduct capital expenditure of ${nf(C)}: ${nf(N)} + ${nf(D)} ${W > 0 ? '−' : '+'} ${nf(Math.abs(W))} − ${nf(C)} = ${cr(F)}.` } } },
{ t: 'fcf', f() { // terminal value, perpetual growth
  const g = oneOf([4, 5]), s = oneOf([5, 8, 10]), k = g + s, X = rnd(1, 12) * 100, F1 = X * (100 + g) / 100, TV = r2(F1 / s * 100);
  return { q: `A company's free cash flow to the firm in the last year of its high growth phase is ${cr(X)}. After that, the cash flow is expected to grow at ${g}% a year for ever. The WACC is ${k}%. Using the perpetual growth model, what is the terminal value at the end of the high growth phase?`,
    o: u4([cr(TV), cr(r2(X / s * 100)), cr(r2(F1 / k * 100)), cr(r2(F1 / (k + g) * 100)), cr(r2(X / k * 100))]),
    ex: `The cash flow of the next year is ${nf(X)} × (1 + ${g}%) = ${nf(F1)}. Terminal value = ${nf(F1)} ÷ (${k}% − ${g}%) = ${nf(F1)} ÷ ${s}% = ${cr(TV)}. This is a value at the end of the high growth phase, and must still be discounted to today.` } } },
{ t: 'fcf', f() { // two-stage value: discount the terminal value too
  const r = oneOf([10, 20]), k = 1 + r / 100, a = rnd(2, 9) * 10, b = rnd(1, 5) * 100, c = rnd(5, 30) * 100, F1 = Math.round(a * k), F2 = Math.round(b * k * k), TV = Math.round(c * k * k);
  return { q: `An analyst expects free cash flow to equity of ${cr(F1)} at the end of year 1 and ${cr(F2)} at the end of year 2. The terminal value at the end of year 2, for all the cash flows after that, is ${cr(TV)}. The cost of equity is ${r}%. What is the value of the equity today?`,
    o: [cr(a + b + c), cr(F1 + F2 + TV), cr(a + b + TV), cr(a + b)],
    ex: `PV of year 1 = ${nf(F1)} ÷ ${k.toFixed(2)} = ${nf(a)}. PV of year 2 = ${nf(F2)} ÷ ${k.toFixed(2)} ÷ ${k.toFixed(2)} = ${nf(b)}. PV of terminal value = ${nf(TV)} ÷ ${k.toFixed(2)} ÷ ${k.toFixed(2)} = ${nf(c)}. Value of equity = ${nf(a)} + ${nf(b)} + ${nf(c)} = ${cr(a + b + c)}. The terminal value has to be discounted to its present value as well.` } } },
{ t: 'fcf', f() { // terminal value from an exit multiple
  const E = rnd(2, 20) * 50, m = rnd(6, 14), R = E * oneOf([4, 5, 6]), P = E * oneOf([2, 3]) / 5;
  return { q: `In the last year of its high growth phase, a company is expected to have revenue of ${cr(R)}, EBITDA of ${cr(E)} and net profit of ${cr(P)}. Comparable firms are valued at an EV/EBITDA multiple of ${m} times. On the multiple method, what is the terminal value at the end of that year?`,
    o: [cr(E * m), cr(R * m), cr(P * m), cr((E + P) * m)],
    ex: `Terminal value = EBITDA at the end of the high growth period × the EV/EBITDA multiple of comparable firms = ${nf(E)} × ${m} = ${cr(E * m)}. It is the expected sale value of the business at that time, and is then discounted to the present.` } } },
{ t: 'fcf', f() { // from value of the business to value of equity
  let V, D, M, Pf, E; do { V = rnd(20, 90) * 100; D = rnd(3, 15) * 100; M = rnd(1, 9) * 50; Pf = rnd(1, 6) * 50; E = V - D - M - Pf } while (E <= 0);
  return { q: `Discounting the FCFF of a company at its WACC gives a value of ${cr(V)} for the business. The company has interest-bearing debt of ${cr(D)}, preferred share capital of ${cr(Pf)} and minority interest of ${cr(M)}. What is the value of its equity?`,
    o: u4([cr(E), cr(V - D), cr(V - M - Pf), cr(V - D - Pf), cr(V + D + M + Pf), cr(V - D - M)]),
    ex: `Value of equity = value of the business − minority interest − preferred share capital − interest-bearing debt = ${nf(V)} − ${nf(M)} − ${nf(Pf)} − ${nf(D)} = ${cr(E)}. All three have a claim that comes before the equity shareholders of the company.` } } },
{ t: 'ev', f() { // fair EV multiple to fair value of equity
  let Eb, m, EV, D, C; do { Eb = rnd(4, 30) * 50; m = oneOf([6, 7, 8, 9, 10, 12]); EV = Eb * m; D = rnd(3, 20) * 50; C = rnd(1, 8) * 50 } while (D < C + 100 || D >= EV);
  return { q: `An analyst believes the fair EV/EBITDA multiple for a company is ${m} times. The company has EBITDA of ${cr(Eb)}, debt of ${cr(D)} and cash and cash equivalents of ${cr(C)}. What is the fair value of its equity?`,
    o: u4([cr(EV - D + C), cr(EV), cr(EV - D), cr(EV + D - C), cr(EV - D - C)]),
    ex: `Fair EV = ${m} × ${nf(Eb)} = ${nf(EV)}. EV = equity + debt − cash, so equity = EV − debt + cash = ${nf(EV)} − ${nf(D)} + ${nf(C)} = ${cr(EV - D + C)}. This is the method of the workbook's case study.` } } },
{ t: 'wacc', f() { // CAPM from the market return
  const Rf = rnd(4, 7), M = rnd(5, 8), Rm = Rf + M, b = oneOf([0.5, 0.8, 1.2, 1.5, 2]), Ke = r2(Rf + b * M);
  return { q: `The risk-free rate is ${Rf}%, the return expected on the market portfolio is ${Rm}% and the beta of a share is ${b}. Using the CAPM, what is the cost of equity?`,
    o: u4([pn(Ke), pn(r2(Rf + b * Rm)), pn(r2(b * Rm)), pn(r2(b * M)), pn(Rm), pn(r2(Rf * b + Rm))]),
    ex: `Ke = Rf + β × (Rm − Rf) = ${Rf}% + ${b} × (${Rm}% − ${Rf}%) = ${Rf}% + ${nf(b * M)}% = ${pn(Ke)}. Beta multiplies the market risk premium of ${M}%, not the whole market return.` } } },
{ t: 'wacc', f() { // CAPM from the market risk premium
  const Rf = rnd(4, 7), M = rnd(5, 8), b = oneOf([0.6, 0.9, 1.1, 1.4, 1.5]), Ke = r2(Rf + b * M);
  return { q: `The risk-free rate is ${Rf}% and the market risk premium (Rm − Rf) is ${M}%. A company's equity beta is ${b}. What is its cost of equity under the CAPM?`,
    o: u4([pn(Ke), pn(Rf + M), pn(r2(b * M)), pn(r2(b * (Rf + M))), pn(r2(Rf * b + M))]),
    ex: `Ke = Rf + β × market risk premium = ${Rf}% + ${b} × ${M}% = ${Rf}% + ${nf(b * M)}% = ${pn(Ke)}. The ${nf(b * M)}% alone is what the workbook calls the equity risk premium.` } } },
{ t: 'wacc', f() { // WACC from weights
  const We = oneOf([40, 50, 60, 70, 80]), Wd = 100 - We, Ke = oneOf([12, 14, 15, 16, 18]), Kd = oneOf([8, 10]), t = oneOf([25, 30]), kd = Kd * (100 - t) / 100, W = r2((Ke * We + kd * Wd) / 100);
  return { q: `A company is funded ${We}% by equity and ${Wd}% by debt. Its cost of equity is ${Ke}%, its cost of debt is ${Kd}% and the tax rate is ${t}%. What is its WACC?`,
    o: u4([pn(W), pn(r2((Ke * We + Kd * Wd) / 100)), pn(r2((Ke * We + Kd * Wd) / 100 * (100 - t) / 100)), pn(r2((Ke * Wd + kd * We) / 100)), pn(r2((Ke + Kd) / 2)), pn(r2((Ke * (100 - t) / 100 * We + Kd * Wd) / 100))]),
    ex: `WACC = Ke × We + Kd × (1 − tax) × Wd = ${Ke}% × ${We}% + ${Kd}% × ${100 - t}% × ${Wd}% = ${nf(Ke * We / 100)}% + ${nf(kd * Wd / 100)}% = ${pn(W)}. Only the cost of debt gets the tax adjustment.` } } },
{ t: 'wacc', f() { // WACC from rupee amounts
  const tot = oneOf([500, 1000, 2000, 4000]), We = oneOf([40, 50, 60, 75, 80]), Wd = 100 - We, E = tot * We / 100, D = tot - E, Ke = oneOf([12, 14, 15, 16, 18]), Kd = oneOf([8, 10]), t = oneOf([25, 30]), kd = Kd * (100 - t) / 100, W = r2((Ke * We + kd * Wd) / 100);
  return { q: `A company has equity of ${cr(E)} and debt of ${cr(D)}. Its cost of equity is ${Ke}%, its cost of debt is ${Kd}% and the tax rate is ${t}%. What is its WACC?`,
    o: u4([pn(W), pn(r2((Ke * We + Kd * Wd) / 100)), pn(r2((Ke * We + Kd * Wd) / 100 * (100 - t) / 100)), pn(r2((Ke * Wd + kd * We) / 100)), pn(r2((Ke + Kd) / 2)), pn(r2((Ke * (100 - t) / 100 * We + Kd * Wd) / 100))]),
    ex: `Weights: equity ${nf(E)} ÷ ${nf(tot)} = ${We}%, debt ${nf(D)} ÷ ${nf(tot)} = ${Wd}%. WACC = ${Ke}% × ${We}% + ${Kd}% × ${100 - t}% × ${Wd}% = ${nf(Ke * We / 100)}% + ${nf(kd * Wd / 100)}% = ${pn(W)}.` } } },
{ t: 'wacc', f() { // after-tax cost of debt
  const Kd = oneOf([8, 9, 10, 11, 12]), t = oneOf([20, 25, 30]), a = r2(Kd * (100 - t) / 100);
  return { q: `A company borrows at ${Kd}% and pays tax at ${t}%. In the WACC formula, what is its cost of debt after the tax adjustment, Kd × (1 − Tax)?`,
    o: [pn(a), pn(Kd), pn(r2(Kd * t / 100)), pn(r2(Kd * (100 + t) / 100))],
    ex: `Kd × (1 − Tax) = ${Kd}% × (1 − ${t}%) = ${Kd}% × ${100 - t}% = ${pn(a)}. In the WACC, only the cost of debt is adjusted for tax.` } } },
{ t: 'yld', f() { // dividend yield
  const P = rnd(4, 60) * 10, y = oneOf([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), D = r2(P * y / 100), E = r2(D * oneOf([2, 2.5, 4, 5]));
  return { q: `A share trades at ${rs(P)}. The company earned an EPS of ${rs(E)} and paid a dividend of ${rs(D)} a share. What is the dividend yield?`,
    o: u4([pn(y), pn(r2(E / P * 100)), pn(r2(D / E * 100)), pn(r2(P / D)), pn(y * 2), pn(y / 2)]),
    ex: `Dividend yield = dividend per share ÷ current price = ${nf(D)} ÷ ${nf(P)} = ${pn(y)}. Dividing the EPS by the price gives the earnings yield of ${pn(r2(E / P * 100))}.` } } },
{ t: 'yld', f() { // dividend yield and price to dividend together
  const D = rnd(2, 12), m = oneOf([16, 20, 25, 40, 50]), P = D * m, y = 100 / m;
  return { q: `A company pays a dividend of ${rs(D)} a share and the share trades at ${rs(P)}. What are the dividend yield and the price to dividend ratio?`,
    o: [`${pn(y)} and ${tm(m)}`, `${pn(m)} and ${tm(y)}`, `${pn(y * 2)} and ${tm(m / 2)}`, `${pn(y / 2)} and ${tm(m * 2)}`],
    ex: `Dividend yield = ${D} ÷ ${nf(P)} = ${pn(y)}. Price to dividend = ${nf(P)} ÷ ${D} = ${tm(m)}: the market pays Rs ${m} for each rupee of dividend. The two are reciprocals of each other.` } } },
{ t: 'yld', f() { // price at which dividend yield matches the post-tax bond return
  const c = oneOf([8, 10]), t = oneOf([20, 25, 30]), post = c * (100 - t) / 100, P = oneOf([50, 100, 150, 200, 250, 500]), D = r2(P * post / 100);
  return { q: `Bonds pay a coupon of ${c}% and an investor pays tax on it at ${t}%. A share pays a dividend of ${rs(D)}, which the investor counts as a post-tax return, as the workbook does. At what share price is the dividend yield equal to the post-tax return on the bonds?`,
    o: u4([rs(P), rs(r2(D / c * 100)), rs(r2(D / (c * t / 100) * 100)), rs(r2(D / (c * (100 + t) / 100) * 100)), rs(P * 2)]),
    ex: `Post-tax return on the bonds = ${c}% × (1 − ${t}%) = ${pn(post)}. The dividend yield equals this when price = ${nf(D)} ÷ ${pn(post)} = ${rs(P)}. Below this price the share yields more than the bond.` } } },
{ t: 'yld', f() { // post-tax return on a bond
  const c = oneOf([6, 7, 8, 9, 10, 12]), t = oneOf([10, 20, 25, 30]), a = r2(c * (100 - t) / 100);
  return { q: `A bond offers a coupon of ${c}% and the investor pays tax at ${t}%. As in the workbook's comparison with dividend yield, what is the post-tax return on the bond?`,
    o: [pn(a), pn(r2(c * t / 100)), pn(c), pn(r2(c * (100 + t) / 100))],
    ex: `Post-tax return = ${c}% × (1 − ${t}%) = ${pn(a)}. The workbook's own example is a 10% coupon at a 30% tax rate, which leaves 7%. A dividend yield above this makes the share look cheap against bonds.` } } },
{ t: 'yld', f() { // earnings yield
  const pe = oneOf([8, 12.5, 15, 16, 20, 25, 40]), E = oneOf([4, 8, 12, 13, 20, 24, 40]), P = pe * E, y = 100 / pe, p3 = x => +(+x).toFixed(3) + '%';
  return { q: `What is the earnings yield, if the price of a stock is ${rs(P)} and its EPS is ${rs(E)}?`,
    o: [pn(y), pn(pe), p3(y / 100), p3(pe / 100)],
    ex: `Earnings yield = EPS ÷ current price = ${nf(E)} ÷ ${nf(P)} = ${pn(y)}. The ${nf(pe)} is the P/E ratio, ${nf(P)} ÷ ${nf(E)}, which is the reciprocal.` } } },
{ t: 'yld', f() { // P/E from profit and shares
  const N = oneOf([5, 10, 20, 25, 50]), E = oneOf([4, 5, 8, 10, 12, 20, 25]), NP = N * E, pe = oneOf([8, 10, 12, 15, 18, 20, 25, 30]), P = pe * E;
  return { q: `A company earned a net profit of ${cr(NP)} and has ${N} crore shares. The share trades at ${rs(P)}. What is its P/E ratio?`,
    o: u4([tm(pe), tm(r2(P / NP)), tm(r2(P / N)), tm(r2(100 / pe)), tm(pe * 2), tm(r2(pe / 2))]),
    ex: `EPS = net profit ÷ number of shares = ${nf(NP)} ÷ ${N} = ${rs(E)}. P/E = price ÷ EPS = ${nf(P)} ÷ ${E} = ${tm(pe)}. An investor pays Rs ${pe} for each rupee of yearly profit.` } } },
{ t: 'yld', f() { // forward P/E
  const e0 = oneOf([8, 10, 12, 16, 20, 24, 40]), g = oneOf([25, 50]), e1 = e0 * (100 + g) / 100, pf = oneOf([8, 10, 12, 16, 20]), P = pf * e1;
  return { q: `A share trades at ${rs(P)}. Its EPS for the last year was ${rs(e0)}, and analysts forecast an EPS of ${rs(e1)} for the next year. What is its forward P/E ratio?`,
    o: u4([tm(pf), tm(r2(P / e0)), tm(r2(P / (e1 - e0))), tm(r2(P / (e0 + e1))), tm(r2(e1 / e0))]),
    ex: `The forward P/E uses the forecasted EPS: ${nf(P)} ÷ ${nf(e1)} = ${tm(pf)}. Using the historical EPS of ${rs(e0)} gives ${tm(r2(P / e0))}, the P/E on past earnings.` } } },
{ t: 'yld', f() { // fair price from peer P/E with a premium or discount
  const pe = oneOf([10, 12, 15, 16, 20, 25]), p = oneOf([10, 20, 25]), up = Math.random() < .6, E = oneOf([8, 10, 12, 20, 25, 30, 40, 50]), f = up ? 100 + p : 100 - p, fair = r2(pe * f / 100 * E);
  return { q: `The average P/E ratio of peers in an industry is ${pe} times, on next year's earnings. An analyst believes a company deserves to trade at a ${p}% ${up ? 'premium' : 'discount'} to its peers because of its ${up ? 'low risk and high growth potential' : 'higher risk and lower growth potential'}. Its expected EPS for next year is ${rs(E)}. What is the fair price of its share?`,
    o: [rs(fair), rs(pe * E), rs(r2(pe * (200 - f) / 100 * E)), rs((pe + p) * E)],
    ex: `Fair P/E = ${pe} × ${up ? '(1 + ' : '(1 − '}${p}%) = ${nf(pe * f / 100)} times. Fair price = ${nf(pe * f / 100)} × ${E} = ${rs(fair)}. The ${p}% is applied to the multiple. It is not added to it as ${p} points.` } } },
{ t: 'yld', f() { // market capitalisation from P/E and net profit
  const NP = rnd(5, 40) * 20, pe = oneOf([8, 10, 12, 15, 18, 20, 25]), BV = NP * oneOf([3, 4, 5, 6]), Eb = NP * 2;
  return { q: `A company has a net profit of ${cr(NP)}, EBITDA of ${cr(Eb)} and a book value of equity of ${cr(BV)}. Its share trades at a P/E ratio of ${pe} times. What is its market capitalisation?`,
    o: u4([cr(pe * NP), cr(BV), cr(pe * Eb), cr(pe * BV), cr(r2(NP / pe))]),
    ex: `P/E = price ÷ EPS, which is the same as market capitalisation ÷ net profit. So market capitalisation = ${pe} × ${nf(NP)} = ${cr(pe * NP)}. The book value of equity of ${cr(BV)} is not its market value.` } } },
{ t: 'yld', f() { // PEG ratio
  let pe, g; do { pe = oneOf([10, 12, 15, 18, 20, 24, 30, 36]); g = oneOf([8, 10, 12, 15, 20, 25, 30]) } while (pe == g);
  const E = oneOf([5, 10, 20, 25, 40]), P = pe * E, peg = r2(pe / g);
  return { q: `A share trades at ${rs(P)} and its EPS is ${rs(E)}. Earnings are expected to grow at ${g}% a year. What is the PEG ratio?`,
    o: u4([nf(peg), nf(r2(g / pe)), nf(r2(pe * g / 100)), nf(pe), nf(r2(P / g))]),
    ex: `P/E = ${nf(P)} ÷ ${E} = ${pe} times. PEG = P/E ÷ growth rate = ${pe} ÷ ${g} = ${nf(peg)}. ${peg < 1 ? 'A PEG below 1 may be treated as undervalued.' : 'A PEG above 1 is seen as overvalued, on Peter Lynch\'s rule of thumb.'}` } } },
{ t: 'yld', f() { // which of two is better on PEG
  let a, b; do { a = { pe: oneOf([10, 12, 14, 15, 16, 18]), g: oneOf([8, 10, 12, 15]) }; b = { pe: oneOf([18, 20, 21, 24, 27, 30]), g: oneOf([15, 18, 20, 25, 30]) }; a.peg = r2(a.pe / a.g); b.peg = r2(b.pe / b.g) } while (a.peg == b.peg || a.pe >= b.pe);
  const E = oneOf([10, 20, 25]), w = a.peg < b.peg ? 'A' : 'B', l = w == 'A' ? 'B' : 'A', lo = nf(Math.min(a.peg, b.peg)), hi = nf(Math.max(a.peg, b.peg));
  return { q: `A Ltd and B Ltd both have an EPS of ${rs(E)}. A Ltd trades at ${rs(a.pe * E)} and is expected to grow at ${a.g}% a year. B Ltd trades at ${rs(b.pe * E)} and is expected to grow at ${b.g}% a year. Which is the better investment on the PEG ratio?`,
    o: [`${w} Ltd, with a PEG of ${lo} against ${hi}`, `${l} Ltd, with a PEG of ${lo} against ${hi}`, `${l} Ltd, with a PEG of ${hi} against ${lo}`, `Neither, as both have a PEG of ${lo}`],
    ex: `P/E: A = ${nf(a.pe * E)} ÷ ${E} = ${a.pe}, B = ${nf(b.pe * E)} ÷ ${E} = ${b.pe}. PEG: A = ${a.pe} ÷ ${a.g} = ${nf(a.peg)}, B = ${b.pe} ÷ ${b.g} = ${nf(b.peg)}. The lower PEG is the more attractive, so ${w} Ltd.${w == 'B' ? ' B has the higher P/E, but its growth more than makes up for it.' : ''}` } } },
{ t: 'yld', f() { // PEG with growth worked out from EPS
  const e0 = oneOf([10, 20, 25, 40, 50]), g = oneOf([10, 12, 15, 20, 25]), e1 = r2(e0 * (100 + g) / 100), pf = oneOf([12, 15, 18, 20, 24, 30]), P = r2(pf * e1), peg = r2(pf / g);
  return { q: `A company earned an EPS of ${rs(e0)} last year and is expected to earn ${rs(e1)} next year. Its share trades at ${rs(P)}. Using the forward P/E and the expected growth in EPS, as the workbook's case study does, what is the PEG ratio?`,
    o: u4([nf(peg), nf(r2(P / e0 / g)), nf(r2(g / pf)), nf(pf), nf(r2(pf * g / 100)), nf(r2(P / e0))]),
    ex: `Growth in EPS = ${nf(e1)} ÷ ${nf(e0)} − 1 = ${g}%. Forward P/E = ${nf(P)} ÷ ${nf(e1)} = ${pf} times. PEG = ${pf} ÷ ${g} = ${nf(peg)}.` } } },
{ t: 'ev', f() { // enterprise value
  let M, D, C; do { M = rnd(10, 90) * 100; D = rnd(2, 30) * 50; C = rnd(1, 12) * 25 } while (D <= C);
  return { q: `A company has a market capitalisation of ${cr(M)}, debt of ${cr(D)} and cash and cash equivalents of ${cr(C)}. What is its enterprise value?`,
    o: [cr(M + D - C), cr(M + D + C), cr(M - D + C), cr(M + D)],
    ex: `EV = value of equity + value of debt − cash and cash equivalents = ${nf(M)} + ${nf(D)} − ${nf(C)} = ${cr(M + D - C)}. A buyer of the whole business takes on the debt and gets the cash.` } } },
{ t: 'ev', f() { // EV/EBITDA or EV/EBIT
  let useE, m, X, EV, D, C, M; do { useE = Math.random() < .5; m = oneOf([6, 7.5, 8, 9, 10, 12]); X = rnd(4, 30) * 20; EV = m * X; D = rnd(2, 20) * 20; C = rnd(1, 8) * 10; M = EV - D + C } while (D <= C || M <= 0);
  const ebitda = useE ? X : X * 5 / 4, ebit = useE ? X * 4 / 5 : X, other = useE ? ebit : ebitda;
  return { q: `A company has a market capitalisation of ${cr(M)}, debt of ${cr(D)} and cash and cash equivalents of ${cr(C)}. Its EBITDA is ${cr(ebitda)} and its EBIT is ${cr(ebit)}. What is its EV/${useE ? 'EBITDA' : 'EBIT'} ratio?`,
    o: u4([tm(m), tm(r2(M / X)), tm(r2((M + D + C) / X)), tm(r2(EV / other)), tm(r2(M / other))]),
    ex: `EV = ${nf(M)} + ${nf(D)} − ${nf(C)} = ${nf(EV)}. EV/${useE ? 'EBITDA' : 'EBIT'} = ${nf(EV)} ÷ ${nf(X)} = ${tm(m)}. Dividing the market capitalisation alone by ${useE ? 'EBITDA' : 'EBIT'} leaves out the debt.` } } },
{ t: 'ev', f() { // EV/Sales for a loss-making company
  let S, m, EV, D, C, M; do { S = rnd(1, 10) * 200; m = oneOf([0.8, 1.2, 1.5, 2, 2.5, 3, 4]); EV = r2(S * m); D = S * oneOf([2, 3, 4]) / 10; C = D * oneOf([1, 2]) / 4; M = EV - D + C } while (D <= C || M <= 0);
  const L = rnd(1, 9) * 10;
  return { q: `A young company made a loss of ${cr(L)} this year on sales of ${cr(S)}, but is expected to turn profitable. Its market capitalisation is ${cr(M)}, its debt is ${cr(D)} and its cash and cash equivalents are ${cr(C)}. What is its EV/Sales ratio?`,
    o: u4([tm(m), tm(r2(M / S)), tm(r2((M + D + C) / S)), tm(r2(S / EV)), tm(r2(M / L))]),
    ex: `EV = ${nf(M)} + ${nf(D)} − ${nf(C)} = ${nf(EV)}. EV/Sales = ${nf(EV)} ÷ ${nf(S)} = ${tm(m)}. Profit multiples cannot be used on a loss, but sales can never be negative.` } } },
{ t: 'ast', f() { // ROE or ROCE as defined in this chapter
  const NW = rnd(4, 30) * 50, D = rnd(2, 20) * 50, CE = NW + D, roce = oneOf([10, 12, 15, 16, 18, 20, 24, 25]), EBIT = CE * roce / 100, NP = Math.round(EBIT * oneOf([.5, .6])), ask = oneOf(['ROE', 'ROCE']), roe = r2(NP / NW * 100);
  return { q: `A company has a net worth of ${cr(NW)} and debt of ${cr(D)}. Its EBIT is ${cr(EBIT)} and its net profit is ${cr(NP)}. Using the formulas given in this chapter, what is its ${ask}?`,
    o: ask == 'ROCE' ? u4([pn(roce), pn(r2(EBIT / NW * 100)), pn(r2(NP / CE * 100)), pn(roe), pn(r2(EBIT / D * 100))]) : u4([pn(roe), pn(r2(NP / CE * 100)), pn(r2(EBIT / NW * 100)), pn(roce), pn(r2(NP / D * 100))]),
    ex: ask == 'ROCE' ? `ROCE = EBIT ÷ total capital employed (debt + net worth) = ${nf(EBIT)} ÷ (${nf(D)} + ${nf(NW)}) = ${nf(EBIT)} ÷ ${nf(CE)} = ${pn(roce)}. It is the return on equity and debt together.` : `ROE = net profit ÷ net worth = ${nf(NP)} ÷ ${nf(NW)} = ${pn(roe)}. It is the return on the book value of equity alone. ROCE uses EBIT and adds the debt: ${nf(EBIT)} ÷ ${nf(CE)} = ${pn(roce)}.` } } },
{ t: 'ast', f() { // book value per share and P/B
  const N = oneOf([20, 40, 50, 100]), a = rnd(2, 20), b = rnd(2, 30), B = 10 + a + b, pb = oneOf([0.8, 1.2, 1.5, 2, 2.5, 3]), P = r2(B * pb);
  return { q: `A finance company has ${N} lakh shares with a face value of Rs 10 each. Its balance sheet shows share capital of ${lk(N * 10)}, share premium of ${lk(N * a)} and reserves and surplus of ${lk(N * b)}. The share trades at ${rs(P)}. What is its price to book value ratio?`,
    o: u4([tm(pb), tm(r2(P / (10 + a))), tm(r2(P / 10)), tm(r2(1 / pb)), tm(r2(P / (a + b)))]),
    ex: `Total equity = ${nf(N * 10)} + ${nf(N * a)} + ${nf(N * b)} = ${lk(N * B)}. Book value per share = ${nf(N * B)} ÷ ${N} = ${rs(B)}. P/B = ${nf(P)} ÷ ${B} = ${tm(pb)}. Reserves are part of the book value.` } } },
{ t: 'ast', f() { // which of two is less expensive on P/B
  let x, y; const mk = () => { const o = { b: rnd(8, 30) * 10, pb: oneOf([0.9, 1.1, 1.2, 1.5, 1.8, 2, 2.5]) }; o.p = r2(o.b * o.pb); return o };
  do { x = mk(); y = mk() } while (x.pb == y.pb || x.p == y.p || (x.p < y.p) == (x.pb < y.pb));
  const w = x.pb < y.pb ? 'X' : 'Y', l = w == 'X' ? 'Y' : 'X', lo = nf(Math.min(x.pb, y.pb)), hi = nf(Math.max(x.pb, y.pb));
  return { q: `Two finance companies have 50 lakh shares each. X Finance has total equity of ${lk(50 * x.b)} and trades at ${rs(x.p)} a share. Y Finance has total equity of ${lk(50 * y.b)} and trades at ${rs(y.p)} a share. Which is less expensive on the price to book value ratio?`,
    o: [`${w} Finance, at ${lo} times against ${hi} times`, `${l} Finance, at ${lo} times against ${hi} times`, `${l} Finance, as its share price is the lower one`, `Neither, as both trade at ${lo} times`],
    ex: `Book value per share: X = ${nf(50 * x.b)} ÷ 50 = ${rs(x.b)}, Y = ${nf(50 * y.b)} ÷ 50 = ${rs(y.b)}. P/B: X = ${nf(x.p)} ÷ ${x.b} = ${nf(x.pb)}, Y = ${nf(y.p)} ÷ ${y.b} = ${nf(y.pb)}. ${w} Finance has the lower ratio. A lower share price by itself says nothing about value.` } } },
{ t: 'ast', f() { // EV to capital employed
  const NW = rnd(2, 20) * 50, D = rnd(1, 10) * 50, CE = NW + D, m = oneOf([1.5, 2, 2.5, 3, 4]), EV = CE * m, C = oneOf([0, 0, 20, 30]), M = EV - D + C;
  return { q: `A business has a net worth of ${cr(NW)}, debt of ${cr(D)}, ${C ? `cash and cash equivalents of ${cr(C)}` : 'no cash or cash equivalents'} and a market capitalisation of ${cr(M)}. What is its EV to capital employed ratio?`,
    o: u4([tm(m), tm(r2(M / CE)), tm(r2(EV / NW)), tm(r2(M / NW)), tm(r2(EV / D)), tm(r2((M + D + C) / CE))]),
    ex: `EV = ${nf(M)} + ${nf(D)}${C ? ' − ' + nf(C) : ''} = ${nf(EV)}. Capital employed = total equity + total debt = ${nf(NW)} + ${nf(D)} = ${nf(CE)}. EV ÷ capital employed = ${nf(EV)} ÷ ${nf(CE)} = ${tm(m)}.` } } },
{ t: 'ast', f() { // return on the money paid
  const roce = oneOf([24, 30, 36, 40, 45, 48, 60]), m = oneOf([1.5, 2, 2.5, 3, 4]), eff = r2(roce / m);
  return { q: `A business earns a ROCE of ${roce}%. An investor buys the whole business at an enterprise value that is ${m} times its capital employed. What return does the investor earn on the money paid?`,
    o: [pn(eff), pn(roce), pn(r2(roce * m)), pn(r2(roce - m))],
    ex: `The ROCE of ${roce}% is earned on the book capital. The investor pays ${m} times that capital, so the return on the money paid is ${roce}% ÷ ${m} = ${pn(eff)}. The workbook's example: 45% ÷ 3 = 15%.` } } },
{ t: 'ast', f() { // the most to pay for a required return
  let roce, req, mx; do { roce = oneOf([24, 30, 36, 40, 45, 48, 60]); req = oneOf([10, 12, 15, 20]); mx = roce / req } while (Math.abs(mx * 100 - Math.round(mx * 100)) > 1e-9);
  const CE = rnd(2, 20) * 100, EV = r2(CE * mx);
  return { q: `A business has capital employed of ${cr(CE)} and earns a ROCE of ${roce}%. An investor wants a return of at least ${req}% on the money paid. What is the highest enterprise value the investor should pay?`,
    o: u4([cr(EV), cr(r2(CE * req / roce)), cr(CE), cr(r2(CE * (roce - req) / 100)), cr(r2(CE * roce / 100)), cr(r2(CE * (roce + req) / 100))]),
    ex: `Highest multiple of capital employed = ROCE ÷ required return = ${roce} ÷ ${req} = ${nf(mx)} times. ${nf(mx)} × ${nf(CE)} = ${cr(EV)}. Check: the business earns ${roce}% of ${nf(CE)} = ${nf(CE * roce / 100)}, which is ${req}% of ${nf(EV)}.` } } },
{ t: 'ast', f() { // net asset value per share
  let N, L, nav, x; do { N = oneOf([5, 10, 20, 25, 50]); L = rnd(4, 40) * 50; nav = rnd(4, 40) * 10; x = oneOf([2, 4, 5, 8, 10]) * 10 } while (x >= nav);
  const MV = L + nav * N, BVA = MV - x * N;
  return { q: `A real estate company has assets with a book value of ${cr(BVA)} and a market value of ${cr(MV)}. Its liabilities are ${cr(L)} and it has ${N} crore shares. What is its net asset value (NAV) per share?`,
    o: u4([rs(nav), rs(r2((BVA - L) / N)), rs(r2(MV / N)), rs(r2((MV + L) / N)), rs(r2(BVA / N))]),
    ex: `NAV = market value of assets − liabilities = ${nf(MV)} − ${nf(L)} = ${cr(MV - L)}. Per share = ${nf(MV - L)} ÷ ${N} = ${rs(nav)}. Using the book value of assets gives ${rs(r2((BVA - L) / N))}, which is the book value per share and not the NAV.` } } },
{ t: 'rel', f() { // sum of the parts
  const nm = ['cement', 'consumer goods', 'hotel']; let e, m, tot, S, alt;
  do { e = [rnd(2, 12) * 50, rnd(2, 12) * 50, rnd(1, 8) * 50]; m = shuf([oneOf([5, 6, 7, 8]), oneOf([10, 12, 14]), oneOf([15, 18, 20])]); tot = e[0] * m[0] + e[1] * m[1] + e[2] * m[2]; S = e[0] + e[1] + e[2]; alt = [S * Math.max(...m), S * Math.min(...m), r2(S * (m[0] + m[1] + m[2]) / 3)] } while (new Set([tot, ...alt]).size < 4);
  return { q: `A conglomerate has three businesses. Its ${nm[0]} business has EBITDA of ${cr(e[0])}, and peers trade at an EV/EBITDA of ${m[0]} times. Its ${nm[1]} business has EBITDA of ${cr(e[1])}, and peers trade at ${m[1]} times. Its ${nm[2]} business has EBITDA of ${cr(e[2])}, and peers trade at ${m[2]} times. What is the enterprise value of the whole company under a sum-of-the-parts valuation?`,
    o: [cr(tot), cr(alt[0]), cr(alt[1]), cr(alt[2])],
    ex: `Each business is valued separately and the values are added: ${nf(e[0])} × ${m[0]} + ${nf(e[1])} × ${m[1]} + ${nf(e[2])} × ${m[2]} = ${nf(e[0] * m[0])} + ${nf(e[1] * m[1])} + ${nf(e[2] * m[2])} = ${cr(tot)}. Applying one multiple to the total EBITDA of ${nf(S)} is not sum-of-the-parts.` } } },
{ t: 'rel', f() { // EV/Capacity from a recent deal
  const c1 = oneOf([2, 4, 5]), per = rnd(2, 9) * 500, X = c1 * per; let c2; do c2 = oneOf([1, 2, 3, 4, 5, 6, 8]); while (c2 == c1);
  return { q: `A steel plant with a capacity of ${c1} million tonnes a year was recently acquired at an enterprise value of ${cr(X)}. Another steel plant, now out of operation, has a capacity of ${c2} million tonne${c2 > 1 ? 's' : ''} a year. On the EV/Capacity metric, with this deal as the comparable, what is the second plant worth?`,
    o: u4([cr(per * c2), cr(X), cr(r2(X * c1 / c2)), cr(X * c2), cr(X + per * c2), cr(per * (c1 + c2 + 1))]),
    ex: `EV per million tonnes in the deal = ${nf(X)} ÷ ${c1} = ${cr(per)}. For ${c2} million tonne${c2 > 1 ? 's' : ''}: ${nf(per)} × ${c2} = ${cr(per * c2)}. The plant has no earnings now, so an operating metric takes the place of a financial one. The deal gives a transaction multiple.` } } },
],
widgets() {
  const on = (ids, f) => ids.forEach(i => $(i).addEventListener('input', f));
  const x2 = v => +(+v).toFixed(2), R = v => nf(Math.round(v));
  // 1. the workbook's bond: value against the return investors expect
  const bond = r => { let v = 100000 / (1 + r / 100) ** 10; for (let t = 1; t <= 10; t++) v += 9000 / (1 + r / 100) ** t; return v };
  const w1 = plot('#w1', 176, w => { const r0 = +$('#br').value, l = 62, rt = 22, top = 24, bot = 146, x = r => l + (r - 5) / 8 * (w - l - rt), y = v => bot - (v - 70000) / 70000 * (bot - top);
    let d = ''; for (let r = 5; r <= 13.01; r += .25) d += (d ? 'L' : 'M') + x(r).toFixed(1) + ' ' + y(bond(r)).toFixed(1);
    return `<text x="0" y="11">Value of the bond, Rs</text>` + [80000, 100000, 120000, 140000].map(v => `<line x1="${l}" x2="${w - rt}" y1="${y(v)}" y2="${y(v)}" stroke="${css('line')}"${v == 100000 ? '' : ' stroke-dasharray="2 3"'}/><text x="${l - 6}" y="${y(v) + 4}" text-anchor="end">${nf(v)}</text>`).join('')
      + [5, 7, 9, 11, 13].map(r => `<text x="${x(r)}" y="${bot + 17}" text-anchor="middle">${r}%</text>`).join('')
      + `<path d="${d}" fill="none" stroke="${css('accent')}" stroke-width="2"/><line x1="${x(r0)}" x2="${x(r0)}" y1="${y(bond(r0))}" y2="${bot}" stroke="${css('soft')}" stroke-dasharray="3 3"/><circle cx="${x(r0)}" cy="${y(bond(r0))}" r="5.5" fill="${css('warm')}" stroke="${css('surface')}" stroke-width="2"/>` });
  const ub = () => { const r = +$('#br').value, v = rs(Math.round(bond(r))); $('#obr').textContent = r + '%'; $('#fb').textContent = `Value at ${r}% = ${v}`;
    $('#sb').textContent = r == 9 ? 'The coupon rate and the expected return are both 9%, so the bond is worth exactly its face value.' : r > 9 ? `Investors want ${r}%, more than the 9% coupon. They will pay only ${v}, less than the face value.` : `Investors accept ${r}%, less than the 9% coupon. They will pay ${v}, more than the face value.`; w1() };
  on(['#br'], ub); ub();
  // 2. Gordon growth model
  const ug = () => { const D = +$('#gd').value, k = +$('#gk').value, g = +$('#gg').value; $('#ogd').textContent = 'Rs ' + D; $('#ogk').textContent = k + '%'; $('#ogg').textContent = g + '%';
    if (g >= k) { $('#gf').textContent = 'P cannot be worked out: g is not below k'; $('#sg').textContent = 'The model assumes that growth is lower than the cost of equity. No company can grow faster than the return investors require for ever.'; return }
    $('#gf').textContent = `P = ${D} ÷ (${k}% − ${g}%) = ${D} ÷ ${x2(k - g)}% = ${rs(x2(D / (k - g) * 100))}`;
    $('#sg').textContent = k - g <= 2 ? 'Growth is very close to the cost of equity, so the value shoots up. A small change in either input now moves the answer a lot.' : g == 0 ? 'With no growth, the share is worth the dividend divided by the cost of equity.' : `The gap between k and g is ${x2(k - g)}%. More growth or a lower required return narrows the gap and lifts the value.` };
  on(['#gd', '#gk', '#gg'], ug); ug();
  // 3. two stages: three years of cash flow, then a terminal value
  const ts = () => { const k = +$('#tk').value / 100, g = +$('#tg').value / 100, pv = [100, 120, 140].map((f, i) => Math.round(f / (1 + k) ** (i + 1))), tv = 140 * (1 + g) / (k - g), ptv = Math.round(tv / (1 + k) ** 3); return { pv, tv, ptv, tot: pv[0] + pv[1] + pv[2] + ptv } };
  const w2 = plot('#w2', 116, w => { const s = ts(), rows = [['PV of year 1', s.pv[0]], ['PV of year 2', s.pv[1]], ['PV of year 3', s.pv[2]], ['PV of terminal value', s.ptv]], l = 136, r = 54;
    return rows.map(([n, v], i) => { const y = 2 + i * 28, bw = Math.max(2, v / s.ptv * (w - l - r)); return `<text x="0" y="${y + 15}">${n}</text><rect x="${l}" y="${y}" width="${bw}" height="20" fill="${css(i < 3 ? 'accent' : 'warm')}"${i < 3 ? '' : ' opacity=".6"'}/><text class="b" x="${l + bw + 6}" y="${y + 15}">${nf(v)}</text>` }).join('') });
  const ut = () => { const s = ts(), k = $('#tk').value, g = $('#tg').value; $('#otk').textContent = k + '%'; $('#otg').textContent = g + '%';
    $('#tf').textContent = `Value of the firm = ${nf(s.pv[0])} + ${nf(s.pv[1])} + ${nf(s.pv[2])} + ${nf(s.ptv)} = Rs ${nf(s.tot)} crore`;
    $('#st').textContent = `Terminal value at the end of year 3 = 140 × (1 + ${g}%) ÷ (${k}% − ${g}%) = Rs ${R(s.tv)} crore. Discounted to today it is ${nf(s.ptv)}, which is ${Math.round(s.ptv / s.tot * 100)}% of the whole value. So a small change in the growth rate or the WACC moves the answer a lot.`; w2() };
  on(['#tk', '#tg'], ut); ut();
  // 4. from beta to WACC. Rf 6%, Rm 12%, tax 30%
  const uw = () => { const b = +$('#wb').value, kd = +$('#wk').value, wd = +$('#wd').value, ke = 6 + b * 6, kda = kd * .7, wacc = (ke * (100 - wd) + kda * wd) / 100, p = v => x2(v) + '%';
    $('#owb').textContent = b.toFixed(1); $('#owk').textContent = kd + '%'; $('#owd').textContent = wd + '%'; $('#x1').textContent = p(ke); $('#x2').textContent = p(kda); $('#x3').textContent = p(wacc);
    $('#wf').textContent = `WACC = ${p(ke)} × ${100 - wd}% + ${p(kda)} × ${wd}% = ${p(wacc)}`;
    $('#sw').textContent = wd == 0 ? 'With no debt, the WACC is simply the cost of equity.' : kda < ke ? `Debt costs ${p(kda)} after tax, against ${p(ke)} for equity, so the blend is below the cost of equity. Remember that more debt also adds financial risk, which beta reflects.` : 'Here debt costs as much as equity or more, so adding debt does not lower the WACC.' };
  on(['#wb', '#wk', '#wd'], uw); uw();
  // 5. return on the money paid: ROCE against the EV multiple
  const ue = () => { const r = +$('#cr').value, m = +$('#cm').value, e = x2(r / m); $('#ocr').textContent = r + '%'; $('#ocm').textContent = x2(m) + 'x'; $('#e1').textContent = r + '%'; $('#e2').textContent = x2(m) + 'x'; $('#e3').textContent = e + '%';
    $('#se').textContent = (m == 1 ? 'You pay exactly the book capital, so you earn the full ROCE. ' : `Every Rs 100 of capital in the business costs you Rs ${Math.round(m * 100)}, so the ${r}% it earns becomes ${e}% for you. `) + `To earn at least 20%, pay no more than ${r} ÷ 20 = ${x2(r / 20)} times the capital employed.` };
  on(['#cr', '#cm'], ue); ue();
  // 6. Sample Ltd: every yardstick at one price
  const ua = () => { const P = +$('#ap').value, mc = P * 10, ev = mc + 800, pe = P / 20, peg = x2(pe / 12), t = v => x2(v) + ' times', rows = [
      ['Dividend yield', `6 ÷ ${P}`, x2(600 / P) + '%'], ['Price to dividend', `${P} ÷ 6`, t(P / 6)], ['Earnings yield', `20 ÷ ${P}`, x2(2000 / P) + '%'], ['P/E', `${P} ÷ 20`, t(pe)], ['PEG', `${x2(pe)} ÷ 12`, peg], ['P/B', `${P} ÷ 100`, t(P / 100)],
      ['Market capitalisation', `${P} × 10 crore shares`, 'Rs ' + nf(mc) + ' crore'], ['EV', `${nf(mc)} + 1,000 − 200`, 'Rs ' + nf(ev) + ' crore'], ['EV/EBITDA', `${nf(ev)} ÷ 500`, t(ev / 500)], ['EV/EBIT', `${nf(ev)} ÷ 400`, t(ev / 400)], ['EV/Sales', `${nf(ev)} ÷ 2,500`, t(ev / 2500)],
      ['EV to capital employed', `${nf(ev)} ÷ (1,000 + 1,000)`, t(ev / 2000)], ['Return on the money paid', `ROCE 20% ÷ ${x2(ev / 2000)}`, x2(40000 / ev) + '%']];
    $('#oap').textContent = 'Rs ' + P; $('#at').innerHTML = '<table><tr><th>Yardstick</th><th>Working</th><th class="n">Result</th></tr>' + rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('') + '</table>';
    $('#sa').textContent = `The same business at a ${P < 300 ? 'lower' : P > 300 ? 'higher' : 'price of Rs 300'}${P == 300 ? '' : ' price'}: ${P == 300 ? 'this is the starting point used in the notes' : P < 300 ? 'the yields rise and every multiple falls' : 'the yields fall and every multiple rises'}. The PEG of ${peg} is ${peg < 1 ? 'below 1, so the share may be treated as undervalued for its growth' : peg == 1 ? 'exactly 1' : 'above 1, so on Lynch\'s rule of thumb the share is not cheap for its growth'}.` };
  on(['#ap'], ua); ua();
  // 7. sum of the parts, a made-up conglomerate
  plot('#w3', 156, w => { const d = [['Consumer goods: EBITDA 500 × 20 times', 10000, 1], ['Hotels: EBITDA 200 × 12 times', 2400, .6], ['Paper: EBITDA 300 × 6 times', 1800, .32]], r = 58, x = v => v / 14200 * (w - r); let acc = 0;
    return d.map(([n, v, o], i) => { const y = i * 36; return `<text x="0" y="${y + 12}">${n}</text><rect x="0" y="${y + 17}" width="${x(v)}" height="13" fill="${css('accent')}" opacity="${o}"/><text class="b" x="${x(v) + 6}" y="${y + 28}">${nf(v)}</text>` }).join('')
      + `<text class="b" x="0" y="122">Sum of the parts: enterprise value</text>` + d.map(([n, v, o]) => { const s = `<rect x="${x(acc)}" y="128" width="${Math.max(1, x(v) - 2)}" height="20" fill="${css('accent')}" opacity="${o}"/>`; acc += v; return s }).join('') + `<text class="b" x="${x(14200) + 6}" y="143">${nf(14200)}</text>` })();
}
};
// a draw is repeated if it shows a zero amount or fewer than four different options
CH.gens.forEach(g => { const f = g.f; g.f = () => { let r, n = 0; do r = f(); while (++n < 200 && (r.o.length != 4 || new Set(r.o).size != 4 || r.o.some(x => /^[−-]/.test(x)) || /Rs 0( |,|\.|\||$)/.test(r.q + '|' + r.o.join('|') + '|' + r.ex))); return r } });
