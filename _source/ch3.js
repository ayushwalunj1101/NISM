// In every question the FIRST option is the correct one. The page shuffles them.
const u4 = a => [...new Set(a)].slice(0, 4); // first four different options
const oneOf = a => a[rnd(0, a.length - 1)];
const nf = x => (+(+x).toFixed(2)).toLocaleString('en-IN');
const tm = x => nf(x) + ' times', lk = x => 'Rs ' + nf(x) + ' lakh', cr = x => 'Rs ' + nf(x) + ' crore';
const CH = {
id: 'ch3',
topics: {
  val: ['Equity, debt and kinds of value', '#values'],
  ent: ['Market cap and enterprise value', '#size'],
  earn: ['Earnings, EPS and dividend', '#earnings'],
  mult: ['Price multiples and DVR', '#multiples'],
  bond: ['Bond basics', '#bond'],
  yld: ['Yields and duration', '#yields'],
  type: ['Types of bonds', '#types'],
  com: ['Commodity terms', '#commodity'],
},
bank: [
// ---------- equity or debt, kinds of value
['val', 'Which statement about equity capital and debt capital is correct?',
 ['Debt has to be returned after a specified time, equity does not', 'Equity earns a fixed annual return, debt does not', 'Debt investors take part in management, equity investors do not', 'Equity investors are lenders, debt investors are owners'],
 'Equity stays with the company for as long as it is needed. Debt earns fixed interest and is repaid at maturity, and lenders have no say in management.'],
['val', 'A business borrows at 12% and earns 14% on the assets created with that money. Who benefits from the extra 2%?',
 ['Equity investors', 'Debt investors', 'Both, in equal parts', 'Neither of them'],
 'The lender gets only the promised 12%. All residual profit belongs to equity. If the business earns less than 12%, equity investors bear the shortfall.'],
['val', 'The equity share capital of a company is calculated as:',
 ['Number of shares issued × face value', 'Number of shares issued × market price', 'Net worth ÷ number of shares issued', 'Market price per share − face value'],
 'For example, 1 lakh shares of Rs 10 each give a share capital of Rs 10 lakh. Shares × market price is the market capitalisation.'],
['val', 'When does the face value of a share usually change?',
 ['When the company splits or consolidates its shares', 'When the market price of the share moves up or down', 'When the company declares a dividend', 'When the company reports a higher profit'],
 'A split reduces the face value and a consolidation increases it. One Rs 10 share split into five becomes five shares of Rs 2 each.'],
['val', 'When a dividend is declared as a percentage, the percentage is reckoned on the:',
 ['Face value', 'Market value', 'Book value', 'Intrinsic value'],
 'A 30% dividend is Rs 3 on a Rs 10 share and Rs 0.60 on a Rs 2 share, whatever the market price.'],
['val', 'In simple terms, book value per share is:',
 ['The theoretical amount each share would get if the company were wound up', 'The price at which the share was last bought and sold on the stock exchange', 'The cost of setting up the same business from scratch today', 'The discounted value of the cash the business will generate'],
 'Book value is net worth (capital plus reserves). Dividing it by the number of outstanding shares gives book value per share.'],
['val', 'A new company wants to set up the same plants and infrastructure that an existing company has. The cost it would have to bear today is the existing firm\'s:',
 ['Replacement value', 'Book value', 'Face value', 'Intrinsic value'],
 'Replacement value is the market value of all the assets of a company at a point of time.'],
['val', 'The intrinsic value of an asset is the:',
 ['Present value of its expected free cash flows', 'Cost of the asset less accumulated depreciation', 'Nominal value fixed at the time of issue', 'Price at which it currently trades in the market'],
 'Warren Buffett calls it the discounted value of the cash that can be taken out of a business during its remaining life.'],
['val', 'An analyst estimates the intrinsic value of a share at Rs 150. It trades at Rs 120. The share is said to be:',
 ['Undervalued', 'Overvalued', 'Fairly valued', 'Trading below face value'],
 'Intrinsic value above the market price means undervalued. Intrinsic value below the market price means overvalued.'],
// ---------- market cap, EV
['ent', 'Market capitalisation is computed as:',
 ['Market price per share × number of outstanding shares', 'Face value per share × number of outstanding shares', 'Market price per share × authorised number of shares', 'Book value per share × number of outstanding shares'],
 'It is the value that market players together place on the entire company at the current price, so it changes continuously.'],
['ent', 'In the market cap formula, "outstanding shares" means shares that are:',
 ['Issued, subscribed and fully paid up', 'Authorised by the company but not yet issued', 'Held only by the promoters', 'Reserved for a future issue'],
 'The workbook warns that this should not be confused with the authorised share capital.'],
['ent', 'It is common to treat which stocks as large cap?',
 ['The top 50 to 100 by market capitalisation', 'The top 200 to 500 by market capitalisation', 'Those with a share price above Rs 1,000', 'Those with a face value of Rs 10'],
 'The next 200 to 500 are treated as mid cap and all the rest as small cap. There is no fixed cut-off.'],
['ent', 'Which ratio is a relevant measure of the size and importance of the stock market of a country?',
 ['Market cap to GDP', 'Price to earnings', 'Price to book value', 'Market cap to sales'],
 'The total market capitalisation is compared with the GDP of the country.'],
['ent', 'In the Enterprise Value formula, which of these is subtracted?',
 ['Cash and cash equivalents', 'Market value of debt', 'Market value of preferred capital', 'Value of non-controlling interest'],
 'EV counts only the capital gainfully employed in the business, so cash, cash equivalents and non-operating financial investments are taken out.'],
['ent', 'Calculate the Enterprise Value (standalone basis) from this information: market capitalisation Rs 10 lakh, total debt Rs 3 lakh, cash Rs 4 lakh.',
 ['Rs 9 lakh', 'Rs 11 lakh', 'Rs 13 lakh', 'Rs 6 lakh'],
 'Workbook sample question 2. EV = market cap + debt − cash = 10 + 3 − 4 = Rs 9 lakh.'],
['ent', 'The fair market value of a company\'s bank debt and unlisted preference shares is not available. For Enterprise Value, the analyst may:',
 ['Use the balance sheet values as a proxy', 'Leave these items out of the calculation', 'Use the face value of the equity shares', 'Count the market capitalisation twice'],
 'Fair market value is preferred, but it is hard to get for unlisted securities and bank debt.'],
['ent', 'Compared with the standalone formula, Enterprise Value on a consolidated basis also adds:',
 ['Non-controlling interest and the subsidiary\'s debt and preferred capital', 'Cash, cash equivalents and non-strategic investments held by the subsidiary', 'The authorised share capital of the parent company', 'The face value of all equity shares of the group'],
 'The cash and non-operating investments of the subsidiary are subtracted, along with those of the parent.'],
// ---------- earnings
['earn', 'Which measure of earnings is available only to the equity owners?',
 ['Net profit', 'EBIT', 'EBITDA', 'Net sales'],
 'EBIT is shared among lenders (interest), the government (tax) and owners. What is left after interest and tax is net profit.'],
['earn', 'EBIT is available to be apportioned among:',
 ['Lenders, the government and owners', 'The owners only', 'Lenders and owners only', 'Suppliers, employees and the customers'],
 'Interest goes to lenders, tax to the government and the balance to the owners.'],
['earn', 'Which measure is the earning available to a business to first recover the capital invested in tangible and intangible assets?',
 ['EBITDA', 'EBIT', 'Net profit', 'Dividend per share'],
 'EBITDA is before depreciation and amortisation, which are the charges for tangible and intangible assets.'],
['earn', 'Trailing Twelve Months (TTM) earnings are the earnings of:',
 ['The immediate previous 12 months, ending in the current month', 'The last completed financial year, whatever the date today', 'The next 12 months, as estimated by the analysts', 'The best 12 months in the history of the company'],
 'Trailing earnings are calculated on a rolling basis. The other common form is trailing four quarters.'],
['earn', 'Earnings computed from projections of future revenue and cost are called:',
 ['Forward earnings', 'Trailing earnings', 'Historical earnings', 'Retained earnings'],
 'Historical earnings belong to previous years, and trailing earnings to the most recent period up to now.'],
['earn', 'For the EPS calculation, the number of shares is, more precisely, the:',
 ['Weighted average outstanding shares, weighted by time', 'Authorised number of shares of the company', 'Number of shares held by the public only', 'Number of shares outstanding on the first day of the year'],
 'EPS is net profit divided by the number of outstanding shares, weighted by the time for which they were outstanding.'],
['earn', 'Dividend Per Share divided by Earnings Per Share is known as the:',
 ['Dividend payout ratio', 'Dividend yield', 'Price to earnings ratio', 'Price to book value ratio'],
 'It shows what part of the profit is distributed to shareholders.'],
// ---------- multiples, DVR
['mult', 'The PE ratio measures:',
 ['The price the market is willing to pay for every Re 1 of earnings', 'The profit the company makes on every Re 1 of its net sales', 'The dividend the company pays on every Re 1 of face value', 'The book value that stands behind every Re 1 of market price'],
 'PE = market price per share ÷ earnings per share. A PE of 12x means the share trades at twelve times its earnings.'],
['mult', 'Why is a PE multiple based on historical earnings of limited value?',
 ['Prices move in anticipation of future earnings', 'Historical earnings are never audited', 'Prices are updated only once a quarter', 'Historical earnings leave out depreciation charges'],
 'Prices change every day, while reported earnings are updated every quarter. So the focus is on the prospective (forward) PE.'],
['mult', 'A share trades at 20 times its current-year earnings but only 15 times its next-year earnings. What does this tell you?',
 ['Its EPS is expected to grow', 'Its price is expected to fall', 'Its EPS is expected to fall', 'Its dividend is expected to stop'],
 'The price is the same in both multiples. A lower forward PE means a bigger EPS in the denominator.'],
['mult', 'The PE multiple of an index moves higher when:',
 ['Prices run ahead of earnings', 'Earnings run ahead of prices', 'Uncertainty about earnings increases', 'Markets correct sharply'],
 'When markets correct and uncertainty about future earnings increases, the PE multiple drops.'],
['mult', 'The Price to Sales ratio is especially useful for companies that:',
 ['Are temporarily making losses', 'Earn very high profits in every quarter', 'Pay no dividend', 'Have no debt at all'],
 'With negative profits, an earnings-based multiple is meaningless, but sales are still positive.'],
['mult', 'All else held constant, a company with a lower P/S ratio than its peers is seen as:',
 ['Relatively undervalued', 'Relatively overvalued', 'Certain to report a loss', 'Unsuitable for comparison'],
 'Profit potential and risk can still justify a premium or a discount, so the ratio should be used along with other data.'],
['mult', 'A share trades at a P/BV of less than 1. Which statement is correct?',
 ['It trades below book value, but may not be a bargain', 'It is always undervalued and therefore a clear value buy', 'Its earnings per share must be negative', 'Its market price is below its face value'],
 'Poor past investments may have to be written down. Not all stocks trading at a discount to book value are bargains.'],
['mult', 'P/BV is considered a good measure for valuing banks and financial institutions because:',
 ['Their balance sheet items are mostly valued at market prices', 'Their earnings are negative in most of the years they operate', 'They are not permitted to declare any dividend', 'They carry very few assets on their books'],
 'Their balance sheets carry liabilities and monetary assets, which are mostly valued at ongoing market prices.'],
['mult', 'For which kind of company may P/BV not be a relevant valuation method?',
 ['A services company with limited assets', 'A bank', 'A financial institution', 'A company with reserves built from profits'],
 'Where the business does not depend on assets, book value says little about its worth.'],
['mult', 'A share with Differential Voting Rights (DVR), as described in the workbook, carries:',
 ['Less than one voting right per share', 'More than one voting right per share', 'A fixed rate of dividend', 'A fixed date of redemption'],
 'It is otherwise like a normal share, and suits investors who want only dividends and capital appreciation.'],
['mult', 'Why would a company issue DVRs?',
 ['To raise capital without diluting voting rights', 'To bring down the face value of its equity shares', 'To convert its debt into equity', 'To avoid declaring any dividend'],
 'DVRs trade as a separate instrument, usually at a discount to the common shares.'],
['mult', 'As per the workbook, the voting power in respect of shares with differential rights shall not exceed what part of the total voting power?',
 ['74%', '25%', '26%', '50%'],
 'This is under the Companies Act, 2013 read with the Companies (Share Capital and Debentures) Rules, 2014.'],
// ---------- bond basics
['bond', 'A bond is issued at a face value of Rs 100 and a coupon of 10% p.a. The interest rates in the market have increased subsequently. This bond is likely to quote:',
 ['At a price below face value', 'At a price above face value', 'At the face value', 'At a price the issuer announces'],
 'Workbook sample question 1. Bond prices and market interest rates move in opposite directions. New bonds pay more, so the old one must become cheaper.'],
['bond', 'Which of these is NOT one of the features (terms) of a debt security?',
 ['Voting rights', 'Coupon', 'Maturity', 'Principal'],
 'The terms are the principal, coupon, maturity, frequency of coupon payment and collateral, if any. Lenders do not vote.'],
['bond', 'What extra right does secured debt give to its investors?',
 ['A claim on the issuer\'s assets if it defaults', 'A share in the residual profit of the issuer', 'A vote in the management of the issuer', 'A higher face value at maturity'],
 'If interest or principal is not paid, those assets can be sold to repay the investors. Unsecured debt has no such option.'],
['bond', 'Debt securities issued through a public issue are:',
 ['Mandatorily listed on a stock exchange', 'Traded only in the OTC market', 'Held by the issuer until maturity', 'Sold only to a select group of investors'],
 'Listing lets them trade in the secondary market. Unlisted securities must be held to maturity or traded over the counter.'],
['bond', 'The coupon rate of a bond is expressed as a percentage of its:',
 ['Face value', 'Market price', 'Purchase price', 'Issue expenses'],
 'Coupon amount = face value × coupon rate. It does not change when the market price changes.'],
['bond', 'Why does the workbook advise against calling the coupon rate the "interest rate"?',
 ['Interest rate means the broad market rate of borrowing and lending', 'The coupon on every bond is reset regularly against a market benchmark', 'Interest is a term that is used only for loans given by banks', 'The coupon rate of a bond changes on every trading day'],
 'The coupon is fixed for the bond. The market interest rate keeps moving and, at its base level, is controlled by the central bank.'],
['bond', 'How is "8.24GS2018" read?',
 ['A government security with an 8.24% coupon, maturing in 2018', 'A government security issued in 2018 at a price of Rs 8.24', 'A corporate bond with 8.24 years left until it matures', 'A Treasury bill of 2018 issued at a discount of 8.24%'],
 'On a face value of Rs 1,000 it pays Rs 82.40 a year, as Rs 41.20 every six months.'],
['bond', 'Treasury bills are issued by the Government of India for:',
 ['91, 182 and 364 days', '30, 60 and 90 days', '1, 5 and 10 years', '7, 14 and 28 days'],
 'Government securities, on the other hand, can run for 30 years or more.'],
['bond', 'Which is the single largest factor contributing to changes in bond prices?',
 ['Maturity', 'Face value', 'Frequency of coupon', 'Listing status'],
 'The market risk in a bond is linked to its term to maturity, which reduces every day and is zero on the maturity date.'],
['bond', 'An investor bought a bond with a face value of Rs 1,000 in the secondary market at Rs 1,040. At maturity, the issuer is liable to repay:',
 ['Rs 1,000', 'Rs 1,040', 'Rs 1,020', 'The market price on that day'],
 'Whatever the price paid in the secondary market, the issuer repays only the principal represented by the face value.'],
// ---------- yields, duration
['yld', 'Holding Period Return on a bond adds up which three items, as a percentage of the cost?',
 ['Coupons, reinvestment income and the gain or loss on sale', 'Coupons, the face value and the premium paid on redemption', 'Face value, market price and the cost of carry', 'Reinvestment income, inflation and the tax paid'],
 'Example: (8 + 8 × 7% + 110 − 104) ÷ 104 = 14%.'],
['yld', 'Why should HPR not be compared with an annualised return?',
 ['It does not consider compounding', 'It ignores the coupons received', 'It ignores the sale price', 'It assumes holding till maturity'],
 'HPR is a crude total return over the holding period. Realised yield is the measure that considers compounding.'],
['yld', 'Current yield is calculated as:',
 ['Coupon ÷ current market price', 'Coupon ÷ face value', 'Face value ÷ current market price', 'Gain on sale ÷ purchase price'],
 'For the 8.24% security trading at Rs 104: 8.24 ÷ 104 = 7.92%. Coupon ÷ face value is just the coupon rate.'],
['yld', 'What is the biggest drawback of current yield?',
 ['It does not consider the future cash flows from the bond', 'It cannot be calculated for bonds that are listed on an exchange', 'It needs a trial-and-error method to compute', 'It assumes that the yield curve stays flat'],
 'That is why it is not widely used. It can be compared to the dividend yield of a stock.'],
['yld', 'Yield to Maturity is the rate which:',
 ['Equates the present value of future cash flows with the market price', 'Divides the annual coupon of the bond by its current market price', 'Stays equal to the coupon rate for the whole life of the bond', 'Measures the weighted average time taken to recover the money'],
 'The cash flows are the coupons, the reinvestment income on them and the redemption value.'],
['yld', 'YTM can also be understood as the bond investment\'s:',
 ['Internal Rate of Return', 'Holding Period Return', 'Current yield', 'Coupon rate'],
 'It can be found by trial and error, or with the XIRR function in Excel.'],
['yld', 'YTM assumes that the coupons received are:',
 ['Reinvested at the same rate for the remaining tenor', 'Spent as soon as they are received', 'Reinvested at a rate that goes up with each passing year', 'Paid only on the maturity date'],
 'This implies a static and flat yield curve, which is not practical. YTM also assumes that the bond is held till maturity.'],
['yld', 'An investor plans to sell a 10-year bond after 5 years. Which measure gives the annualised return for this holding period?',
 ['Realised yield', 'Yield to maturity', 'Current yield', 'Coupon rate'],
 'YTM applies only if the bond is held till maturity. Realised yield uses the sale proceeds and the actual reinvestment rate.'],
['yld', 'Duration measures:',
 ['The weighted average time to get back the money invested', 'The exact number of days left until the bond is redeemed', 'The time gap between two coupon payment dates', 'The period for which the bond has been listed so far'],
 'The weights are the present values of the cash flows. This is Macaulay duration, and it is usually less than the term to maturity.'],
['yld', 'Modified duration is a measure of:',
 ['Sensitivity of the bond price to interest rate changes', 'Credit risk, which is the chance that the issuer defaults', 'Liquidity of the bond in the market', 'Reinvestment income on the coupons'],
 'Modified duration = Macaulay duration ÷ (1 + y). The higher it is, the more the price reacts to rates.'],
['yld', 'Other things being the same, which bond has the higher duration?',
 ['The one with the lower coupon', 'The one with the higher coupon', 'The one with the shorter maturity', 'The one with the higher yield'],
 'Duration is higher with a longer maturity, a lower coupon and a lower yield. Higher duration means higher interest rate risk.'],
['yld', 'As a bond comes closer to maturity, its duration:',
 ['Decreases, making the bond less risky', 'Increases, making the bond more risky', 'Stays the same until redemption', 'Becomes equal to the coupon rate'],
 'Duration is not a static number. It changes with the tenor and the yield of the bond.'],
['yld', 'Interest rates decline. Compared with bonds of low modified duration, bonds of high modified duration will see:',
 ['A greater increase in price', 'A smaller increase in price', 'A greater fall in price', 'No change in price'],
 'They also suffer greater losses in price when rates increase.'],
// ---------- types of bonds
['type', 'How does an investor earn a return on a zero-coupon bond?',
 ['From the gap between issue price and redemption value', 'From coupons that are paid to the holder every six months', 'From dividends declared by the issuer', 'From a coupon reset against a benchmark'],
 'Zeroes are issued at a discount to face value and redeemed at par.'],
['type', 'Why do zero-coupon bonds carry more interest rate risk than a coupon-paying bond of the same maturity?',
 ['They have a higher duration', 'They have a higher coupon', 'They are always unsecured', 'They are never listed'],
 'All the money comes back only at the end, so the price is more sensitive to rates.'],
['type', 'Treasury bills, commercial papers and certificates of deposit are examples of:',
 ['Short-term zero-coupon instruments', 'Floating rate bonds', 'Perpetual bonds', 'Long-term inflation indexed securities'],
 'They mature in less than a year, so they are also called money market instruments.'],
['type', 'Zero-coupon bonds of very long tenure, issued at a steep discount to face value, are known as:',
 ['Deep discount bonds', 'Inverse floaters', 'Masala bonds', 'Principal protected notes'],
 'IDBI issued such bonds many years back. Kisan Vikas Patra is another example.'],
['type', 'In a floating rate bond, the coupon is:',
 ['Reset periodically with reference to a benchmark', 'Fixed for the whole life of the bond', 'Not paid at any time before maturity', 'Paid only in the years when the issuer makes a profit'],
 'The benchmark may be an inflation index, inter-bank rates or call rates. The reset is typically every six months.'],
['type', 'Floating rate bonds are especially useful for investors when interest rates are:',
 ['Rising', 'Falling', 'Unchanged', 'Fixed by the issuer'],
 'The coupon keeps tracking market rates, so these bonds carry lower interest rate risk, also called price risk.'],
['type', 'The maximum and minimum limits on the coupon of a floating rate bond are called:',
 ['Cap and floor', 'Call and put', 'Premium and discount', 'Spot and basis'],
 'The cap is the upper limit and the floor is the lower limit.'],
['type', 'Bonds whose coupons move inversely to the benchmark are known as:',
 ['Inverse floaters', 'Deep discount bonds', 'Zero-coupon bonds', 'External bonds'],
 'They are found in developed markets.'],
['type', 'When a convertible bond is converted into equity:',
 ['Debt leaves the balance sheet and EPS gets diluted', 'Debt and EPS both increase', 'Equity capital falls and EPS rises', 'The issuer repays the face value in cash on that date'],
 'Equity capital increases, so the same profit is spread over more shares. The issuer does not have to repay the debt.'],
['type', 'A Principal Protected Note protects the principal if held to maturity. Which risk does the investor still carry?',
 ['Credit risk of the issuer', 'No risk of any kind', 'Risk of margin calls', 'Risk of losing voting rights'],
 'Principal protection does not mean absence of credit risk. Investors are exposed to the credit risk of the issuer.'],
['type', 'How is a Principal Protected Note typically built?',
 ['Debt that grows back to the principal, plus riskier assets for return', 'Only equity shares, backed by a guarantee from the stock exchange itself', 'Only government securities, held until the maturity date', 'Bank deposits, with insurance for the whole amount invested'],
 'The rest of the money goes into equity, derivatives, commodities and other products with the potential for high returns.'],
['type', 'Which inflation measure is used to calculate the index ratio of Inflation Indexed Bonds (IIBs)?',
 ['Wholesale Price Index', 'Consumer Price Index', 'Index of Industrial Production', 'Nifty 50'],
 'The Consumer Price Index was used for the retail Inflation Indexed National Saving Securities-Cumulative 2013.'],
['type', 'On maturity, an Inflation Indexed Bond pays:',
 ['The higher of face value and inflation-adjusted principal', 'The lower of face value and inflation-adjusted principal', 'Only the face value, without any adjustment', 'Only the coupons accumulated over the years'],
 'Both the coupon income and the principal are adjusted for inflation.'],
['type', 'The Inflation Indexed National Saving Securities-Cumulative 2013 carried a fixed interest of 1.5%. What happens to it in a period of deflation?',
 ['It is still payable, as it is the floor', 'It is reduced in line with the fall in prices', 'It is not paid for that period', 'It is converted into principal'],
 'The fixed rate is the floor and is payable even if there is deflation. Interest is compounded half-yearly and paid with the principal at maturity.'],
['type', 'Why may companies in emerging markets prefer to issue bonds in US dollars?',
 ['Such currencies carry significantly lower interest rates', 'Such bonds carry no currency risk at all for the issuing company', 'Such bonds do not have to be repaid', 'Such bonds always convert into equity'],
 'The catch is foreign currency risk. If the dollar appreciates, the issuer needs more local currency to repay.'],
['type', 'A company hedges the currency risk of its foreign currency bond through derivative contracts. The hedge may:',
 ['Remove or reduce the benefit of the lower interest rate', 'Double the benefit that comes from the lower interest rate', 'Convert the bond into a Masala bond', 'Remove the need to repay the principal'],
 'The cost of hedging eats into the interest rate differential that made the foreign borrowing attractive.'],
['type', 'The coupon on an AT1 perpetual bond can be paid:',
 ['Only from distributable profits', 'From fresh borrowings, if needed', 'Only on the maturity date', 'Only in the form of new bonds'],
 'If the bank has no distributable profits, it cannot pay the coupon. The coupon is also non-cumulative.'],
['type', 'A bank skips the coupon on its AT1 perpetual bond this year. What happens next year?',
 ['The missed coupon is not carried forward', 'The missed coupon is paid with interest', 'The bond must be redeemed at once', 'The coupon rate is doubled'],
 'The coupon on AT1 bonds is non-cumulative.'],
['type', 'Where do AT1 perpetual bonds rank among a bank\'s obligations?',
 ['Below deposits and all other bonds', 'Above deposits, below other bonds', 'Equal to the bank\'s deposits', 'Above all other liabilities'],
 'They are subordinate to deposits, loans from other banks and all other bonds. They can also be converted into equity on a pre-specified event.'],
// ---------- commodity terms
['com', 'The spot price of a commodity is the price for:',
 ['Immediate delivery', 'Delivery on the futures expiry date', 'Delivery after one year', 'Storage for one month'],
 'It is derived from the supply and demand of the commodity, and is the basis for futures contracts.'],
['com', 'Basis is calculated as:',
 ['Spot price − futures price', 'Futures price − spot price', 'Spot price × cost of carry', 'Futures price ÷ spot price'],
 'It shows the extent of the relation between spot and futures prices.'],
['com', 'A commodity derivative is said to be in contango when:',
 ['The futures price is higher than the spot price', 'The futures price is lower than the spot price', 'The futures price is equal to the spot price', 'The spot price has not been announced'],
 'This may reflect the cost of carrying the underlying asset.'],
['com', 'Backwardation may occur when there is:',
 ['Strong near-term demand or limited availability', 'A high cost of storage and insurance', 'No demand at all for the commodity', 'A very long time left until the contract expiry date'],
 'In backwardation the futures price is lower than the spot price.'],
['com', 'Which of these is NOT a part of the cost of carry?',
 ['The spot price of the commodity', 'Cost of storage', 'Cost of insurance', 'Cost of financing'],
 'Cost of carry covers storage, insurance, transportation, financing and other costs of holding the commodity until a future date.'],
['com', 'The Final Settlement Price (FSP) is very important in case of:',
 ['Cash settlement, or delivery default by a short seller', 'Storage of the commodity in a warehouse', 'Quality testing of the commodity by a registered assayer', 'Daily collection of margins from the buyers'],
 'Exchanges disseminate spot prices daily and use them to determine the FSP.'],
['com', 'On expiry, how are commodity futures contracts settled, as per the workbook?',
 ['Through delivery of the commodity between buyer and seller', 'Through conversion into shares held in demat form', 'Through an automatic rollover to the next contract', 'Through a refund of the margin, with no other payment or delivery'],
 'Unlike other financial instruments held in demat form, commodities are deliverable contracts.'],
['com', 'In a contango market, the basis is:',
 ['Negative', 'Positive', 'Zero', 'Not defined'],
 'Basis = spot − futures. In contango the futures price is higher, so the result is negative.'],
],
cases: [
{ id: 'A', t: 'mult',
  text: '<p><b>Case study.</b> Zenith Tools Ltd has 20 lakh equity shares of Rs 10 each, so its equity capital is Rs 2 crore. Reserves are Rs 4 crore. Net profit for the year is Rs 1.2 crore. The share trades at Rs 90. The company has debt of Rs 5 crore, cash of Rs 2 crore and no preferred capital. It declares a dividend of 30%.</p>',
  qs: [
  ['What is the EPS?', ['Rs 6', 'Rs 3', 'Rs 0.60', 'Rs 12'],
   'EPS = net profit ÷ shares = Rs 1.2 crore ÷ 20 lakh = Rs 6. Rs 3 is the dividend per share.'],
  ['What are the PE and P/BV ratios?', ['PE 15 and P/BV 3', 'PE 15 and P/BV 9', 'PE 30 and P/BV 3', 'PE 3 and P/BV 15'],
   'PE = 90 ÷ 6 = 15. Net worth = 2 + 4 = Rs 6 crore, so book value per share = Rs 30 and P/BV = 90 ÷ 30 = 3. Using the face value of Rs 10 gives the wrong answer of 9.'],
  ['What is the Enterprise Value on a standalone basis?', ['Rs 21 crore', 'Rs 25 crore', 'Rs 9 crore', 'Rs 13 crore'],
   'Market cap = 20 lakh × 90 = Rs 18 crore. EV = 18 + 5 − 2 = Rs 21 crore. Starting from the book net worth of Rs 6 crore gives the wrong answer of Rs 9 crore.'],
  ['What is the dividend payout ratio?', ['50%', '30%', '3.33%', '20%'],
   'DPS = 30% of Rs 10 = Rs 3. Payout = DPS ÷ EPS = 3 ÷ 6 = 50%. The 3.33% is DPS ÷ price, which is the dividend yield.']]},
{ id: 'B', t: 'yld',
  text: '<p><b>Case study.</b> Farah buys a bond with a face value of Rs 1,000 and a 9% coupon paid once a year, with 6 years left to maturity. She pays Rs 960. One year later she receives the coupon of Rs 90 and, on the same day, sells the bond for Rs 990.</p>',
  qs: [
  ['What was the current yield when she bought the bond?', ['9.38%', '9.00%', '9.09%', '12.50%'],
   'Current yield = coupon ÷ market price = 90 ÷ 960 = 9.38%. The 9% is the coupon rate, on face value.'],
  ['What is her holding period return?', ['12.50%', '9.38%', '3.13%', '12.12%'],
   'The coupon came on the day of sale, so there is no reinvestment income. HPR = (90 + 990 − 960) ÷ 960 = 120 ÷ 960 = 12.5%.'],
  ['The bond was trading below its face value when she bought it. What does this say about market interest rates then?', ['They were above the coupon rate of 9%', 'They were below the coupon rate of 9%', 'They were exactly equal to 9%', 'Nothing can be said about them'],
   'Price and market rates move in opposite directions. A bond quotes below face value when the market offers more than its coupon.'],
  ['Another bond has the same coupon and yield, but 10 years left to maturity. Compared with Farah\'s bond, it has:', ['Higher duration and higher interest rate risk', 'Higher duration and lower interest rate risk', 'Lower duration and higher interest rate risk', 'Lower duration and lower interest rate risk'],
   'Other things being the same, the higher the time to maturity, the higher the duration and the interest rate risk.']]},
{ id: 'C', t: 'com',
  text: '<p><b>Case study.</b> Gold trades at Rs 1,00,000 for 10 grams in the spot market. The cost of carry is 9% per annum. A futures contract that expires in 4 months trades at Rs 1,03,500.</p>',
  qs: [
  ['What is the fair value of the 4-month futures contract?', ['Rs 1,03,000', 'Rs 1,09,000', 'Rs 1,02,250', 'Rs 97,000'],
   'F = 1,00,000 + (1,00,000 × 9% × 4/12) = 1,00,000 + 3,000 = Rs 1,03,000. Rs 1,09,000 uses a full year of carry.'],
  ['What is the basis at the traded futures price?', ['−Rs 3,500', '+Rs 3,500', '−Rs 500', '+Rs 500'],
   'Basis = spot − futures = 1,00,000 − 1,03,500 = −Rs 3,500.'],
  ['The market for this contract is in:', ['Contango', 'Backwardation', 'Cash settlement', 'Delivery default'],
   'The futures price is higher than the spot price.'],
  ['A month later, a supply shortage pushes the spot price to Rs 1,06,000 while the futures trade at Rs 1,05,000. The market is now in:', ['Backwardation, with a positive basis', 'Backwardation, with a negative basis', 'Contango, with a positive basis', 'Contango, with a negative basis'],
   'Futures are now below spot, which is backwardation. Basis = 1,06,000 − 1,05,000 = +Rs 1,000. Limited availability is a typical cause.']]},
],
gens: [
{ t: 'val', f() { // dividend per share
  const fv = oneOf([1, 2, 5, 10]), d = rnd(20, 250, 10), p = rnd(60, 900, 10);
  return { q: `A share with a face value of ${rs(fv)} trades at ${rs(p)}. The company declares a dividend of ${d}%. What is the dividend per share?`,
    o: u4([rs(fv * d / 100), rs(p * d / 100), rs(d), rs(d / 10), rs(fv * d / 10), rs(d / 100), rs(fv * d)]),
    ex: `Dividend % is always on face value: ${d}% of ${rs(fv)} = ${rs(fv * d / 100)}. The market price of ${rs(p)} is not used.` } } },
{ t: 'val', f() { // share split
  const k = oneOf([2, 5, 10]), n = rnd(50, 500, 50);
  return { q: `An investor holds ${n} shares with a face value of Rs 10 each. The company splits each share into ${k}. What does the investor hold after the split?`,
    o: [`${nf(n * k)} shares of ${rs(10 / k)} each`, `${nf(n * k)} shares of Rs 10 each`, `${n} shares of ${rs(10 / k)} each`, `${n} shares of ${rs(10 * k)} each`],
    ex: `A split multiplies the number of shares and divides the face value: ${n} × ${k} = ${nf(n * k)} shares of Rs 10 ÷ ${k} = ${rs(10 / k)} each.` } } },
{ t: 'val', f() { // share capital
  const n = rnd(2, 50), fv = oneOf([2, 5, 10]), p = fv + rnd(2, 9) * 10;
  return { q: `A company issues ${n} lakh shares with a face value of ${rs(fv)} each, at a price of ${rs(p)} per share. What is its equity share capital?`,
    o: [lk(n * fv), lk(n * p), lk(n * (p - fv)), lk(n * (p + fv))],
    ex: `Equity share capital = shares issued × face value = ${n} lakh × ${fv} = ${lk(n * fv)}. The extra ${rs(p - fv)} per share is the premium, not share capital.` } } },
{ t: 'ent', f() { // market cap
  const n = rnd(10, 90, 5), a = n + rnd(2, 10) * 5, p = rnd(20, 400, 10);
  return { q: `A company has an authorised capital of ${a} lakh shares of Rs 10 each. Of these, ${n} lakh shares are issued, subscribed and fully paid up. The share trades at ${rs(p)}. What is its market capitalisation?`,
    o: u4([cr(n * p / 100), cr(a * p / 100), cr(n / 10), cr(a / 10), cr((a - n) * p / 100), cr((a + n) * p / 100)]),
    ex: `Market cap = market price × outstanding shares = ${p} × ${n} lakh = ${lk(n * p)} = ${cr(n * p / 100)}. Authorised shares and face value are not used.` } } },
{ t: 'ent', f() { // enterprise value
  const B = rnd(10, 35), M = rnd(40, 200), P = rnd(2, 15), D = rnd(5, 60), C = rnd(2, 20), I = rnd(1, 9);
  return { q: `A company shows total equity of ${cr(B)} in its balance sheet. The market capitalisation of its shares is ${cr(M)}. It has preferred capital of ${cr(P)}, debt of ${cr(D)}, cash and equivalents of ${cr(C)} and non-operating financial investments of ${cr(I)}. What is its Enterprise Value on a standalone basis?`,
    o: u4([cr(M + P + D - C - I), cr(B + P + D - C - I), cr(M + P + D + C + I), cr(M + P + D), cr(M + D - C)]),
    ex: `EV = market cap + preferred capital + debt − cash − financial investments = ${M} + ${P} + ${D} − ${C} − ${I} = ${cr(M + P + D - C - I)}. The balance sheet equity of ${cr(B)} is book value and is not used.` } } },
{ t: 'earn', f() { // EPS
  const s = oneOf([2, 4, 5, 8, 10, 20, 25, 40, 50]), e = rnd(2, 30), np = e * s, dv = np * oneOf([20, 25, 30, 40, 60]) / 100;
  return { q: `A company earned a net profit of ${lk(np)} and paid a total dividend of ${lk(dv)}. It has ${s} lakh shares outstanding. What is its EPS?`,
    o: u4([rs(e), rs(dv / s), rs((np - dv) / s), rs((np + dv) / s), rs(e * 2)]),
    ex: `EPS = net profit ÷ shares outstanding = ${nf(np)} lakh ÷ ${s} lakh = ${rs(e)}. Dividing the dividend by the shares gives the DPS of ${rs(dv / s)}.` } } },
{ t: 'earn', f() { // payout ratio
  const d = rnd(10, 80, 10), po = oneOf([20, 25, 40, 80]), e = d * 10 / po;
  return { q: `A company with an EPS of ${rs(e)} declares a dividend of ${d}% on its shares of face value Rs 10. What is its dividend payout ratio?`,
    o: u4([po + '%', d + '%', (100 - po) + '%', nf(10000 / po) + '%', nf(po / 2) + '%']),
    ex: `DPS = ${d}% of Rs 10 = ${rs(d / 10)}. Payout ratio = DPS ÷ EPS = ${nf(d / 10)} ÷ ${nf(e)} = ${po}%.` } } },
{ t: 'mult', f() { // PE
  const pe = rnd(8, 40), e = oneOf([2, 4, 5, 8, 10, 20]), P = pe * e, s = oneOf([5, 10, 20, 50]), np = e * s;
  return { q: `A company has a net profit of ${lk(np)} and ${s} lakh shares outstanding. Its share trades at ${rs(P)}. What is its PE ratio?`,
    o: u4([tm(pe), tm(P / np), tm(e), tm(P / s), tm(pe * 2), tm(pe / 2)]),
    ex: `EPS = ${nf(np)} lakh ÷ ${s} lakh = ${rs(e)}. PE = price ÷ EPS = ${nf(P)} ÷ ${e} = ${pe} times.` } } },
{ t: 'mult', f() { // forward PE
  const e1 = oneOf([5, 10, 20]), f = rnd(8, 24), P = f * e1, e0 = e1 * .8;
  return { q: `A share trades at ${rs(P)}. Its EPS for the last year was ${rs(e0)}, and analysts expect an EPS of ${rs(e1)} for the coming year. What is its forward PE?`,
    o: u4([tm(f), tm(P / e0), tm(P / (e0 + e1)), tm(e1 / e0), tm(f / 2)]),
    ex: `Forward PE uses the expected EPS: ${nf(P)} ÷ ${e1} = ${f} times. On last year's EPS the PE is ${nf(P)} ÷ ${e0} = ${nf(P / e0)} times, which is higher because EPS is expected to grow.` } } },
{ t: 'mult', f() { // P/S
  const sps = oneOf([10, 20, 25, 40, 50]), n = oneOf([10, 20, 40, 50]), ps = oneOf([.5, 1.5, 2, 3, 4, 5]), P = ps * sps;
  return { q: `A company has annual net sales of ${cr(sps * n / 100)} and ${n} lakh shares outstanding. Its share trades at ${rs(P)}. What is its P/S ratio?`,
    o: u4([tm(ps), tm(1 / ps), tm(sps), tm(P / n), tm(ps * 2), tm(ps * 3), tm(sps / 2)]),
    ex: `Sales per share = ${lk(sps * n)} ÷ ${n} lakh = ${rs(sps)}. P/S = ${nf(P)} ÷ ${sps} = ${ps} times. Market cap ÷ sales gives the same answer.` } } },
{ t: 'mult', f() { // P/BV
  const n = oneOf([2, 5, 10]), bv = oneOf([20, 25, 40, 50, 60]), pb = oneOf([.5, .8, 1.5, 2, 3]), P = pb * bv, E = 10 * n, R = (bv - 10) * n;
  return { q: `A company has equity capital of ${lk(E)}, reserves and surplus of ${lk(R)} and ${n} lakh shares outstanding. The market price is ${rs(P)}. What is its P/BV ratio?`,
    o: u4([tm(pb), tm(P / 10), tm(P / (bv - 10)), tm(1 / pb), tm(pb * 2), tm(bv / 10), tm(pb * 3), tm(pb + 1)]),
    ex: `Book value per share = net worth ÷ shares = (${E} + ${R}) ÷ ${n} = ${rs(bv)}. P/BV = ${nf(P)} ÷ ${bv} = ${pb} times. Reserves are part of net worth.` } } },
{ t: 'bond', f() { // half-yearly coupon
  const c = oneOf([6.1, 6.54, 6.79, 7.1, 7.26, 7.38, 7.72, 8.24, 8.6]), fv = oneOf([100, 1000]), yr = rnd(2030, 2046);
  return { q: `"${c.toFixed(2)}GS${yr}" is a government security with a face value of ${rs(fv)}. How much coupon does its holder receive every six months?`,
    o: [rs(fv * c / 200), rs(fv * c / 100), rs(fv * c / 400), rs(fv * c / 1200)],
    ex: `Yearly coupon = ${c}% of ${rs(fv)} = ${rs(fv * c / 100)}. Government securities pay semi-annually, so each payment is half of that: ${rs(fv * c / 200)}.` } } },
{ t: 'yld', f() { // current yield
  const c = rnd(6, 12) + oneOf([0, .25, .5, .75]), P = 100 + oneOf([-1, 1]) * rnd(2, 10);
  return { q: `A bond with a face value of Rs 100 and a coupon of ${c}% trades at ${rs(P)}. What is its current yield?`,
    o: u4([pc(c / P * 100), pc(c), pc(c * P / 100), pc((c + 100 - P) / P * 100), pc(c / 2)]),
    ex: `Current yield = coupon ÷ market price = ${c} ÷ ${P} = ${pc(c / P * 100)}. It is ${P < 100 ? 'above' : 'below'} the coupon rate because the price is ${P < 100 ? 'below' : 'above'} the face value.` } } },
{ t: 'yld', f() { // HPR
  const B = rnd(95, 108), C = rnd(7, 11), r = rnd(5, 9), S = B + oneOf([-4, -3, -2, 2, 3, 4, 5, 6, 8]), h = (C + C * r / 100 + S - B) / B * 100;
  return { q: `An investor buys a bond at ${rs(B)}, earns ${rs(C)} as coupon which is reinvested at ${r}% for a period of one year, and finally sells the bond at ${rs(S)}. What is the holding period return?`,
    o: u4([pc(h), pc((C + S - B) / B * 100), pc((C + C * r / 100) / B * 100), pc((S - B) / B * 100), pc(C / B * 100)]),
    ex: `HPR = (coupon + reinvestment income + gain or loss on sale) ÷ cost = (${C} + ${nf(C * r / 100)} + ${S - B < 0 ? '(−' + (B - S) + ')' : S - B}) ÷ ${B} = ${pc(h)}.` } } },
{ t: 'yld', f() { // modified duration
  const y = rnd(5, 12), D = +(rnd(20, 90) / 10 * (1 + y / 100)).toFixed(2), f = x => x.toFixed(2) + ' years';
  return { q: `A bond has a Macaulay duration of ${D} years and a yield to maturity of ${y}%. What is its modified duration?`,
    o: u4([f(D / (1 + y / 100)), f(D * (1 + y / 100)), f(D + y / 10), f(D - y / 10), f(D / 2)]),
    ex: `Modified duration = Macaulay duration ÷ (1 + y) = ${D} ÷ ${(1 + y / 100).toFixed(2)} = ${f(D / (1 + y / 100))}.` } } },
{ t: 'yld', f() { // realised yield, two years
  const P0 = rnd(940, 1040, 10), C = oneOf([80, 90, 100, 110, 120]), r = oneOf([6, 8, 10, 12]), S = P0 + oneOf([-30, -20, -10, 10, 20, 30, 40, 50, 60]);
  const acc = C * (1 + r / 100) + C + S, x = acc / P0 - 1, ry = Math.sqrt(acc / P0) - 1, cy = C / P0;
  return { q: `An investor buys a bond for ${rs(P0)}. It pays a coupon of ${rs(C)} at the end of each year. The investor reinvests the first coupon at ${r}% for one year, and sells the bond for ${rs(S)} at the end of 2 years, just after the second coupon. What is the realised yield per year?`,
    o: u4([pc(ry * 100), pc(x * 50), pc(x * 100), Math.abs(cy - ry) > .004 && Math.abs(cy - x / 2) > .004 ? pc(cy * 100) : pc(ry * 50), pc(ry * 200)]),
    ex: `Coupons with reinvestment = ${C} × ${(1 + r / 100).toFixed(2)} + ${C} = ${rs(acc - S)}. Add the sale price: ${rs(acc)}. Divide by the purchase price: ${(acc / P0).toFixed(4)}. Take the square root (2 years) and subtract 1: ${pc(ry * 100)}. Simply halving the total return of ${pc(x * 100)} ignores compounding.` } } },
{ t: 'type', f() { // zero-coupon bond
  const p = rnd(880, 960, 5) / 10, a = (100 - p) / p * 100;
  return { q: `A one-year zero-coupon bond with a face value of Rs 100 is issued at ${rs(p)} and redeemed at par. What return does the investor earn for the year?`,
    o: [pc(a), pc(100 - p), 'Nil, as the bond pays no coupon', pc((100 - p) * p / 100)],
    ex: `The return is the gap between issue price and redemption value, on the money invested: (100 − ${p}) ÷ ${p} = ${pc(a)}. Dividing by the face value gives the wrong answer of ${pc(100 - p)}.` } } },
{ t: 'type', f() { // inflation indexed bond
  const fv = oneOf([100, 1000]), rc = oneOf([1.5, 2, 2.5, 3]), i0 = oneOf([100, 120, 160, 200]), k = oneOf([1.05, 1.1, 1.2, 1.25]), i1 = Math.round(i0 * k);
  return { q: `An Inflation Indexed Bond has a face value of ${rs(fv)} and a fixed real coupon of ${rc}%, paid once a year. The reference index was ${i0} on the issue date and is ${i1} on the coupon date. What is the coupon amount?`,
    o: [rs(fv * k * rc / 100), rs(fv * rc / 100), rs(fv * k), rs(fv * rc / 100 / k)],
    ex: `Index ratio = ${i1} ÷ ${i0} = ${k}. Inflation-adjusted principal = ${fv} × ${k} = ${rs(fv * k)}. Coupon = ${rc}% of that = ${rs(fv * k * rc / 100)}.` } } },
{ t: 'com', f() { // fair value of futures
  const S = rnd(8, 18) * 6000, c = oneOf([6, 8, 9, 12]), m = oneOf([1, 2, 3, 4, 6]), k = S * c * m / 1200;
  return { q: `Gold costs ${rs(S)} for 10 grams in the spot market, and the cost of carry is ${c}% per annum. What is the fair value of a futures contract that expires in ${m} month${m > 1 ? 's' : ''}?`,
    o: [rs(S + k), rs(S + S * c / 100), rs(k), rs(S - k)],
    ex: `F = spot + (spot × cost of carry × months ÷ 12) = ${nf(S)} + (${nf(S)} × ${c}% × ${m}/12) = ${nf(S)} + ${nf(k)} = ${rs(S + k)}.` } } },
{ t: 'com', f() { // basis
  const S = rnd(40, 90) * 100, d = rnd(2, 12) * 25, up = Math.random() < .5, F = up ? S + d : S - d;
  const o = (sign, st) => `${sign}${rs(d)}, and the market is in ${st}`;
  return { q: `A commodity trades at ${rs(S)} in the spot market, and its futures contract trades at ${rs(F)}. What is the basis, and what is the market called?`,
    o: up ? [o('−', 'contango'), o('+', 'contango'), o('−', 'backwardation'), o('+', 'backwardation')] : [o('+', 'backwardation'), o('−', 'backwardation'), o('+', 'contango'), o('−', 'contango')],
    ex: `Basis = spot − futures = ${nf(S)} − ${nf(F)} = ${up ? '−' : '+'}${rs(d)}. The futures price is ${up ? 'higher' : 'lower'} than the spot price, which is ${up ? 'contango' : 'backwardation'}.` } } },
],
widgets() {
  const on = (ids, f) => ids.forEach(i => $(i).addEventListener('input', f));
  // 1. enterprise value, the workbook example
  plot('#w1', 164, w => {
    const rows = [['Market cap', 34], ['Preferred capital', 8.5], ['Debt', 6.4], ['Cash', -2.5], ['Investments', -1.4]], l = 124, r = 50, x = v => l + v / 50 * (w - l - r), y6 = 138; let c = 0, s = '';
    rows.forEach(([n, v], i) => { const a = x(Math.min(c, c + v)), b = x(Math.max(c, c + v)), y = 2 + i * 26;
      s += `<text x="0" y="${y + 15}">${n}</text><rect x="${a}" y="${y}" width="${b - a}" height="20" fill="${css(v > 0 ? 'accent' : 'warm')}" opacity=".45"/><text class="b" x="${b + 6}" y="${y + 15}">${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}</text>`; c += v });
    return s + `<line x1="${l}" x2="${l}" y1="0" y2="${y6 + 22}" stroke="${css('soft')}"/><text class="b" x="0" y="${y6 + 15}">Enterprise Value</text><rect x="${l}" y="${y6}" width="${x(45) - l}" height="20" fill="${css('accent')}"/><text class="b" x="${x(45) + 6}" y="${y6 + 15}">45.0</text>` })();
  // 2. three multiples of one company
  const u2 = () => { const p = +$('#r2').value, f = d => +(p / d).toFixed(1); $('#o2').textContent = 'Rs ' + p; $('#m1').textContent = f(4) + 'x'; $('#m2').textContent = f(10) + 'x'; $('#m3').textContent = f(20) + 'x';
    $('#s2').textContent = p < 20 ? `At Rs ${p} the share trades below its book value of Rs 20. It looks cheap, but first ask why the market prices it so low.` : `At Rs ${p} the market pays Rs ${f(4)} for every Re 1 of profit, Rs ${f(10)} for every Re 1 of sales and Rs ${f(20)} for every Re 1 of book value.` };
  on(['#r2'], u2); u2();
  // 3. price against current yield and YTM: Rs 100 bond, 8% yearly coupon, 5 years
  const ytm = P => { let a = 0, b = .6; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; let v = 100 / (1 + m) ** 5; for (let t = 1; t <= 5; t++) v += 8 / (1 + m) ** t; v > P ? a = m : b = m } return (a + b) * 50 }, cy = P => 800 / P;
  const w3 = plot('#w3', 236, (w, h) => {
    const l = 40, r = 100, t = 12, b = 42, x = v => l + (v - 85) / 30 * (w - l - r), y = v => t + (13 - v) / 9 * (h - t - b), P = +$('#r3').value;
    const line = (f, c) => { let d = ''; for (let p = 85; p <= 115; p += .5) d += (d ? 'L' : 'M') + x(p).toFixed(1) + ' ' + y(f(p)).toFixed(1); return `<path d="${d}" fill="none" stroke="${css(c)}" stroke-width="2"/><circle cx="${x(P)}" cy="${y(f(P))}" r="5.5" fill="${css(c)}" stroke="${css('surface')}" stroke-width="2"/>` };
    return [4, 6, 10, 12].map(g => `<line x1="${l}" x2="${w - r}" y1="${y(g)}" y2="${y(g)}" stroke="${css('line')}"/><text x="${l - 8}" y="${y(g) + 4}" text-anchor="end">${g}%</text>`).join('')
      + `<line x1="${l}" x2="${w - r}" y1="${y(8)}" y2="${y(8)}" stroke="${css('soft')}" stroke-dasharray="5 4"/><text x="${l - 8}" y="${y(8) + 4}" text-anchor="end">8%</text><line x1="${x(P)}" x2="${x(P)}" y1="${t}" y2="${h - b}" stroke="${css('soft')}" stroke-dasharray="3 3"/>`
      + [85, 100, 115].map(g => `<text x="${x(g)}" y="${h - 22}" text-anchor="middle">${g}</text>`).join('') + `<text x="${(l + w - r) / 2}" y="${h - 4}" text-anchor="middle">Price you pay (Rs)</text>`
      + line(ytm, 'accent') + line(cy, 'warm')
      + `<text x="${w - r + 8}" y="${y(8) + 4}">Coupon 8%</text><text class="b" x="${w - r + 8}" y="${y(cy(115)) + 4}">Current yield</text><text class="b" x="${w - r + 8}" y="${y(ytm(115)) + 4}">YTM</text>` });
  const u3 = () => { const P = +$('#r3').value, a = cy(P).toFixed(2), b = ytm(P).toFixed(2); $('#o3').textContent = 'Rs ' + P;
    $('#s3').textContent = P == 100 ? 'At face value, the current yield and the YTM both equal the coupon rate of 8%.' : P < 100 ? `Below face value: current yield ${a}%, YTM ${b}%. The YTM is higher, because you also gain Rs ${100 - P} when the bond is repaid at Rs 100.` : `Above face value: current yield ${a}%, YTM ${b}%. The YTM is lower, because you lose Rs ${P - 100} when the bond is repaid at Rs 100.`; w3() };
  on(['#r3'], u3); u3();
  // 4. duration: present value of each year's cash flow
  const dur = () => { const c = +$('#r4c').value, n = +$('#r4n').value, yv = +$('#r4y').value / 100, pv = []; let P = 0, D = 0;
    for (let k = 1; k <= n; k++) { const v = (c + (k == n ? 100 : 0)) / (1 + yv) ** k; pv.push(v); P += v; D += v * k } return { c, n, yv, pv, D: D / P } };
  const w4 = plot('#w4', 206, (w, h) => {
    const { n, pv, D } = dur(), l = 6, r = 6, t = 30, b = 36, x = v => l + v / 10.6 * (w - l - r), bw = Math.min(36, (w - l - r) / 15), mx = Math.max(...pv), base = h - b, end = D > 6.5;
    return pv.map((v, i) => `<rect x="${x(i + 1) - bw / 2}" y="${base - v / mx * (base - t)}" width="${bw}" height="${Math.max(1, v / mx * (base - t))}" fill="${css('accent')}" opacity=".45"/>`).join('')
      + `<line x1="${l}" x2="${w - r}" y1="${base}" y2="${base}" stroke="${css('soft')}"/>` + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(g => `<text x="${x(g)}" y="${base + 16}" text-anchor="middle"${g > n ? ' opacity=".45"' : ''}>${g}</text>`).join('') + `<text x="${w / 2}" y="${h - 2}" text-anchor="middle">Year</text>`
      + `<line x1="${x(D)}" x2="${x(D)}" y1="${t - 8}" y2="${base}" stroke="${css('warm')}" stroke-width="2"/><path d="M${x(D) - 6} ${base + 1}L${x(D)} ${base - 9}L${x(D) + 6} ${base + 1}Z" fill="${css('warm')}"/><text class="b" x="${x(D) + (end ? -8 : 8)}" y="${t - 12}" text-anchor="${end ? 'end' : 'start'}">Duration ${D.toFixed(2)} years</text>` });
  const u4d = () => { const { c, n, yv, D } = dur(); $('#o4c').textContent = c + '%'; $('#o4n').textContent = n; $('#o4y').textContent = Math.round(yv * 100) + '%';
    $('#s4').textContent = `Macaulay duration is ${D.toFixed(2)} years against a maturity of ${n} year${n > 1 ? 's' : ''}. Modified duration is ${(D / (1 + yv)).toFixed(2)}. ` + (c == 0 ? 'With no coupon, all the money comes at the end, so the duration equals the maturity.' : 'Try a lower coupon, a longer maturity or a lower yield. The duration goes up each time.'); w4() };
  on(['#r4c', '#r4n', '#r4y'], u4d); u4d();
  // 5. contango and backwardation
  plot('#w5', 150, w => {
    const g = 24, pw = (w - g) / 2, bw = Math.min(64, pw / 3.2), base = 112;
    const panel = (x0, name, fh, col, note) => { const sx = x0 + pw / 2 - bw - 6, fx = x0 + pw / 2 + 6;
      return `<text class="b" x="${x0}" y="14">${name}</text><rect x="${sx}" y="${base - 56}" width="${bw}" height="56" fill="${css('soft')}" opacity=".3"/><rect x="${fx}" y="${base - fh}" width="${bw}" height="${fh}" fill="${css(col)}" opacity=".5"/><line x1="${x0}" x2="${x0 + pw}" y1="${base}" y2="${base}" stroke="${css('soft')}"/><text x="${sx + bw / 2}" y="${base + 16}" text-anchor="middle">Spot</text><text x="${fx + bw / 2}" y="${base + 16}" text-anchor="middle">Futures</text><text x="${x0}" y="${base + 34}">${note}</text>` };
    return panel(0, 'Contango', 82, 'accent', 'Basis is negative') + panel(pw + g, 'Backwardation', 34, 'warm', 'Basis is positive') })();
}
};
