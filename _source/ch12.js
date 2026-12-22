// In every question the FIRST option is the correct one. The page shuffles them.
const CH = {
id: 'ch12',
topics: {
  ret: ['Measuring returns', '#returns'],
  risk: ['Types of risk', '#risks'],
  sys: ['Systematic and unsystematic', '#systematic'],
  meas: ['Measuring risk and beta', '#measuring'],
  val: ['Value checks, equity and bonds', '#valuation'],
  adj: ['Risk-adjusted returns', '#adjusted'],
  bias: ['Biases and gurus', '#biases'],
  liq: ['Liquidity ratios', '#liquidity'],
},
bank: [
// ---------- returns
['ret', 'An investor pays brokerage both when buying and when selling shares. How should it be treated when calculating the return?',
 ['Added to the cost on purchase and deducted from the proceeds on sale', 'Added to the cost on purchase and added to the proceeds on sale', 'Deducted from the cost on purchase and deducted from the proceeds on sale', 'Ignored on purchase and deducted from the dividend received'],
 'Brokerage raises what you pay and lowers what you receive, so it reduces the return both times.'],
['ret', 'Which measure assumes that the periodic returns from an investment are re-invested?',
 ['Compounded Annual Growth Rate', 'Holding period return', 'Simple annualised return', 'Absolute return'],
 'CAGR is a compound rate, so it assumes returns are reinvested and earn returns themselves. The other three ignore compounding.'],
['ret', 'An investor bought a share, received dividends on three different dates and then sold it. Which Excel function gives the annual return directly?',
 ['XIRR', 'NPV', 'STDEV.S', 'FV'],
 'The basic CAGR formula handles only one start value and one end value. XIRR takes many cash flows with their dates.'],
['ret', 'The price of a share has gone up, but the investor has not sold it. In the calculation of ROI, this gain is:',
 ['Included, although it is unrealised', 'Excluded until the share is sold', 'Included only if a dividend was also paid', 'Included only after one full year'],
 'The workbook states that an increase in price forms part of the return whether or not it is realised.'],
['ret', 'A fund shows a CAGR of 12% over five years. What does this tell you?',
 ['12% is a smoothened rate, and the return in each year may have been different', 'The fund earned exactly 12% in each of the five years', 'The fund earned a total of 12% over the five years', 'The fund will earn about 12% in the sixth year'],
 'CAGR is the single steady rate that links the start value to the end value. It hides the ups and downs in between.'],
['ret', 'CAGR is the accepted standard measure of return in financial markets, except when:',
 ['The holding period is less than one year', 'The holding period is more than five years', 'The investment is in equity shares', 'The final value is below the initial value'],
 'Compounding a return of a few months into a yearly figure would be misleading, so periods below one year are the exception.'],
['ret', 'What is the main limitation of the holding period return?',
 ['It does not consider how long the investment was held', 'It does not consider the dividend received', 'It does not consider the commission paid', 'It does not consider the capital invested'],
 'A 23% return looks the same whether it took one year or five, so it cannot be used to compare investments held for different periods.'],
['ret', 'Which of these investments gives no periodic return at all?',
 ['Gold', 'A debenture', 'A bank fixed deposit', 'A rented property'],
 'Gold and other commodities only change in price. Debentures and deposits pay interest, and property pays rent.'],
['ret', 'Why should ROI be used with care for equity and mutual funds?',
 ['Future returns are not known and are estimated from past returns and assumptions', 'The formula for ROI cannot be applied to market-linked products', 'Dividends are never included in the calculation of ROI', 'ROI can only be calculated for periods longer than a year'],
 'When returns are not known in advance, the ROI shown is only an estimate built on past data.'],
// ---------- types of risk
['risk', 'Callability feature in bonds _____.',
 ['Is most prevalent when interest rates are expected to fall', 'Favours investors', 'Is against the interest of issuers', 'Is most prevalent when interest rates are expected to rise'],
 'Workbook sample question 1. When rates fall, issuers repay costly bonds early and borrow again at a lower rate. This helps the issuer, not the investor.'],
['risk', 'A bond pays an 8% coupon and inflation rises to 9%. What is the approximate real return?',
 ['−1%', '+1%', '+17%', '−8%'],
 'Real return is roughly the interest rate minus inflation: 8 − 9 = −1%. The issuer has not defaulted, but the investor still loses purchasing power.'],
['risk', 'What happens to reinvestment risk when interest rates fall?',
 ['It increases, because coupons must be reinvested at lower rates', 'It reduces, because bond prices rise at the same time', 'It stays the same, because the coupon is fixed', 'It disappears, because the bond will be called'],
 'The coupon amount is fixed, but the rate you can earn on it when you reinvest it has dropped.'],
['risk', 'Which choice helps an investor protect a debt investment from reinvestment risk?',
 ['Choosing the cumulative option', 'Choosing the monthly payout option', 'Choosing a bond with a higher coupon', 'Choosing a bond with a call feature'],
 'In the cumulative option the interest is not paid out, so there is nothing to reinvest at a new rate.'],
['risk', 'Inflation risk is highest in which of these?',
 ['Fixed deposits and bonds', 'Equity shares', 'Equity mutual funds', 'Shares of commodity producers'],
 'Both interest and principal are fixed in rupees. With equity, companies can raise selling prices as costs rise, so profits and share prices can keep up.'],
['risk', 'Inflation risk is also known as:',
 ['Purchasing power risk', 'Reinvestment risk', 'Default risk', 'Market risk'],
 'Inflation reduces what each rupee can buy, which is its purchasing power.'],
['risk', 'An investor holds an 8% bond. New bonds of similar rating are now issued at 9%. What will happen to the price of the old bond?',
 ['It falls until its yield is close to 9%', 'It rises until its yield is close to 9%', 'It stays at face value, since the coupon is fixed', 'It falls until its coupon becomes 9%'],
 'Buyers will accept the lower coupon only at a lower price. The coupon never changes. The price adjusts until the yield matches the market.'],
['risk', 'The rating of a bond is cut from AAA to BBB. What does this mean for the issuer\'s future borrowing?',
 ['Cost of borrowing rises, because the credit risk is higher', 'Cost of borrowing falls, because the credit risk is higher', 'Cost of borrowing rises, because the liquidity is higher', 'Cost of borrowing does not change until a default happens'],
 'A lower rating signals a greater chance of default, so investors ask for a higher interest rate.'],
['risk', 'Which of these borrowings is considered free of default risk?',
 ['Borrowing by a sovereign government in its own currency', 'Borrowing by a sovereign government in a foreign currency', 'Borrowing by a company rated AAA by a rating agency', 'Borrowing by a large public sector bank'],
 'A government can tax its people or print its own currency. It cannot print foreign currency, and even AAA companies carry some credit risk.'],
['risk', 'Business risk is usually measured as the:',
 ['Standard deviation of EBIT or EBITDA', 'Standard deviation of the share price', 'Beta of the share against the index', 'Modified duration of the company\'s bonds'],
 'Business risk is about swings in operating income, so it is measured on operating profit and not on the share price.'],
['risk', 'Why do bank deposits not carry market risk?',
 ['They are not traded, and the maturity amount is fixed in advance', 'They are traded, but only between banks', 'They are protected against a rise in inflation', 'They can be withdrawn at any time without a penalty'],
 'Market risk needs a traded price that can fall. A deposit has none. It can still suffer from inflation risk.'],
['risk', 'The possibility that a government nationalises an industry is an example of:',
 ['Political risk', 'Business risk', 'Credit risk', 'Liquidity risk'],
 'Unfavourable government action, such as nationalisation, tax changes or licensing, is political risk.'],
['risk', 'In the order book of a bond, the best buy and sell prices are far apart and very few units are on offer. Which risk does this show?',
 ['Liquidity risk', 'Credit risk', 'Call risk', 'Inflation risk'],
 'A wide gap and small quantities mean you cannot sell quickly at a fair price. The workbook shows this with a Sovereign Gold Bond order book.'],
['risk', 'Which credit rating symbol represents default status?',
 ['D', 'B', 'A1', 'BBB'],
 'AAA and A1 show the highest credit worthiness and D shows default. SEBI has standardised these symbols.'],
['risk', 'In theory, why should equity prices suffer when interest rates rise?',
 ['The cost of capital rises, so the present value of future cash flows falls', 'The cost of capital falls, so companies borrow more than they need', 'The dividend rate is fixed by law and cannot be increased', 'The default risk of government bonds increases'],
 'Discounting the same cash flows at a higher rate gives a lower value today. In practice, costlier loans also reduce expansion and profits.'],
// ---------- systematic / unsystematic
['sys', 'Which of these is an unsystematic risk?',
 ['Credit risk', 'Inflation risk', 'Interest rate risk', 'Reinvestment risk'],
 'Credit, business and liquidity risks (CBL) are specific to a security and can be diversified. The others affect the whole market.'],
['sys', 'Which of these is a systematic risk?',
 ['Reinvestment risk', 'Business risk', 'Credit risk', 'Liquidity risk'],
 'Remember REMII for systematic: Reinvestment, Exchange rate, Market, Inflation, Interest rate.'],
['sys', 'Systematic risk is also known as:',
 ['Undiversifiable risk', 'Diversifiable risk', 'Company-specific risk', 'Operational risk'],
 'It affects the whole market, so adding more securities cannot remove it.'],
['sys', 'Ajay owns shares of only one infrastructure company. The government reduces its focus on infrastructure. For Ajay, this is mainly:',
 ['Unsystematic risk, which he can reduce by investing in other sectors', 'Systematic risk, since every government decision affects all sectors', 'Systematic risk, which he can reduce by buying other infrastructure shares', 'Unsystematic risk, which cannot be reduced in any way'],
 'The change hits one sector, so holding other sectors helps. Buying more infrastructure companies would not, since they would all be affected.'],
['sys', 'Ashima moves her bond portfolio towards highly rated bonds. What is the effect?',
 ['Credit risk falls, but interest rate risk remains', 'Interest rate risk falls, but credit risk remains', 'Both credit risk and interest rate risk disappear', 'Neither credit risk nor interest rate risk changes'],
 'Higher ratings mean a smaller chance of default. But when rates rise, the prices of all bonds fall, including AAA ones.'],
// ---------- measuring risk
['meas', 'The VaR (5%) of a portfolio for one month is 8%. What does this mean?',
 ['There is 95% confidence that the loss in a month will not exceed 8%', 'There is 5% confidence that the loss in a month will not exceed 8%', 'There is 92% confidence that the loss in a month will not exceed 5%', 'There is 8% probability that the loss in a month will exceed 5%'],
 'Confidence level = 1 − significance level = 95%. There is a 5% chance that the loss is more than 8%.'],
['meas', 'Modified duration measures the sensitivity of:',
 ['A bond\'s price to small changes in interest rates', 'A stock\'s return to the return of the index', 'An option\'s price to the price of the underlying', 'A company\'s profit to changes in its sales'],
 'It is a measure of interest rate risk. The second option describes beta and the third describes delta.'],
['meas', 'Delta measures the sensitivity of:',
 ['An option\'s price to a small change in the underlying asset\'s price', 'A bond\'s price to a small change in interest rates', 'A stock\'s return to a change in the index return', 'A portfolio\'s return to a change in inflation'],
 'Delta belongs to options and is a measure of market risk.'],
['meas', 'A stock has a beta of 0.7. Compared with the market, the stock is:',
 ['Less volatile', 'More volatile', 'Equally volatile', 'Not affected by the market'],
 'A beta below 1 means the stock moves less than the market. It still moves with the market, only by about 70% as much.'],
['meas', 'How does the workbook distinguish risk from uncertainty?',
 ['Risk is known uncertainty, where the causes are understood and can be measured', 'Uncertainty is known risk, where the causes are understood and can be measured', 'Risk applies to equity, while uncertainty applies to debt', 'Risk refers to losses, while uncertainty refers to gains'],
 'When nothing is known about the cause, it is uncertainty. Once research explains the cause, it can be measured and is called risk.'],
['meas', 'Standard deviation is estimated from a sample of n yearly returns. The sum of squared differences from the average is divided by:',
 ['n − 1', 'n', 'n + 1', '√n'],
 'For a sample the divisor is n − 1. In Excel, this is STDEV.S.'],
['meas', 'Which of these is NOT needed to find the expected return using CAPM?',
 ['Standard deviation of the stock', 'Risk-free rate', 'Beta of the stock', 'Return of the market'],
 'CAPM: expected return = Rf + Beta × (Rm − Rf). Standard deviation is used in the Sharpe ratio.'],
['meas', 'What is the main criticism of beta by value investors such as Seth Klarman?',
 ['It relies on past price movements and ignores business fundamentals', 'It relies on business fundamentals and ignores past price movements', 'It can be calculated only for companies that pay a dividend', 'It measures only the risk that can be diversified away'],
 'Klarman argued that one number based on past price fluctuations cannot describe the full risk of a security.'],
// ---------- valuation, bonds vs equity
['val', 'The _______ refers to the difference between value and prices, when securities are bought at a price significantly below their intrinsic value.',
 ['Margin of safety', 'Sensitivity analysis', 'Intrinsic value', 'Holding period return'],
 'Workbook sample question 3. The bigger the gap between value and price, the higher the margin of safety.'],
['val', 'In sensitivity analysis, an analyst:',
 ['Changes one variable and keeps all the others constant', 'Changes all the variables together by the same percentage', 'Keeps all variables constant and changes the model', 'Compares the model with those of other analysts'],
 'This shows how strongly the value depends on that one input, such as the discount rate in a DCF model.'],
['val', 'Which statement about margin of safety is correct?',
 ['It gives a cushion for error but does not guarantee a successful investment', 'It guarantees a successful investment if it is more than 25%', 'It is fixed by the regulator for each type of security', 'It is higher when the price is above the intrinsic value'],
 'Intrinsic value is itself an estimate, so a cushion helps but cannot guarantee the result. There is no universal standard for its width.'],
['val', 'An analyst values a company under a best case, a worst case and a most likely case. This is called:',
 ['Scenario analysis', 'Sensitivity analysis', 'Ratio analysis', 'Trend analysis'],
 'Scenario analysis changes the whole picture. Sensitivity analysis changes one variable at a time.'],
['val', 'Equity returns come primarily from:',
 ['Appreciation in the value of the investment', 'Regular dividends paid by the company', 'Interest paid on the capital invested', 'A fixed premium paid at maturity'],
 'Dividend is a small part of the total return from equity, and neither part is assured.'],
['val', 'Bond returns come primarily from:',
 ['Coupon income', 'Gains from falling interest rates', 'Dividend income', 'Gains from rising credit ratings'],
 'Coupon is the main part. Price gains when interest rates fall add a smaller amount.'],
['val', 'According to Warren Buffett, when should an investor put capital in bonds rather than stocks?',
 ['When the rate of return on bonds is greater than that on stocks', 'When the rate of return on stocks is greater than that on bonds', 'When the stock market has fallen for a long period', 'When interest rates in the economy are very low'],
 'His rule is to compare the two at the time of investing and choose the higher one.'],
// ---------- risk adjusted
['adj', '_______ factors the systematic risk using equity beta.',
 ['Jensen\'s Alpha', 'Sharpe ratio', 'Standard deviation', 'Value at Risk'],
 'Based on workbook sample question 4. The workbook uses this exact sentence for Jensen\'s Alpha. It also lists Treynor as an option there, and Treynor does use beta, so go by the wording.'],
['adj', 'The Sharpe ratio measures the risk premium earned per unit of:',
 ['Standard deviation', 'Beta', 'Modified duration', 'Value at Risk'],
 'Sharpe uses standard deviation (total risk). Treynor uses beta (systematic risk).'],
['adj', 'Which measure suits an investor who has spread wealth well across many asset classes?',
 ['Treynor ratio', 'Sharpe ratio', 'Standard deviation', 'Holding period return'],
 'For a diversified investor the company-specific risk has cancelled out, so only beta matters. That is the Treynor ratio.'],
['adj', 'An investor has put most of their wealth into one investment and is not well diversified. Which measure is most appropriate?',
 ['Sharpe ratio', 'Treynor ratio', 'Jensen\'s Alpha', 'Beta'],
 'An undiversified investor carries total risk, which is standard deviation, so the Sharpe ratio fits.'],
['adj', 'A portfolio has a positive Jensen\'s Alpha. This means it earned:',
 ['More than the return expected from CAPM', 'More than the risk-free rate but less than CAPM', 'Exactly the return expected from CAPM', 'More than every other portfolio in the market'],
 'Alpha = portfolio return − CAPM return. Positive means it earned more than its beta required.'],
['adj', 'Fund X returned 18% and Fund Y returned 14%, but Fund Y has the higher Sharpe ratio. What can you conclude?',
 ['Fund Y earned more return for each unit of total risk', 'Fund Y earned more return for each unit of beta', 'Fund X took less total risk than Fund Y', 'Fund X earned less than the risk-free rate'],
 'Fund X earned more in total, but took much more risk to do it.'],
// ---------- biases and gurus
['bias', '____________ bias can prevent investors from benefiting from market corrections.',
 ['Anchoring', 'Projection', 'Herd mentality', 'Confirmation'],
 'Workbook sample question 2, and the workbook marks Anchoring as the answer. An anchored investor holds on to old information, such as an earlier price, and ignores new information. So the investor keeps waiting for the "right price" and does not act when the market corrects. Herd mentality is a tempting option, but the workbook links it to entering when markets are overheated.'],
['bias', 'Studies show that the pain of a loss is about twice as strong as the pleasure of a gain of the same size. Which bias does this explain?',
 ['Loss aversion', 'Anchoring', 'Ownership bias', 'Projection bias'],
 'Because losses hurt more, people prefer to do nothing, even when the analysis favours action.'],
['bias', 'A stock has fallen from Rs 500 to Rs 300 after its business weakened permanently. The investor still waits for Rs 500 before selling. Which bias is this?',
 ['Anchoring', 'Herd mentality', 'Winner\'s curse', 'Gambler\'s fallacy'],
 'The investor is stuck on an old price that is no longer relevant. The decision should depend on today\'s price and value.'],
['bias', 'A stock has closed lower for six days in a row. A trader buys it, believing that it simply has to rise on the seventh day. Which bias is this?',
 ['Gambler\'s fallacy', 'Anchoring', 'Confirmation bias', 'Ownership bias'],
 'The trader expects a random event to balance itself out. Past falls alone do not make a rise due.'],
['bias', 'In a competitive auction, a company pays far more than the target is worth, only to make sure it wins. This is known as:',
 ['Winner\'s curse', 'Herd mentality', 'Loss aversion', 'Ownership bias'],
 'It is a win behaviourally but may be a loss financially.'],
['bias', 'A trader buys a stock expecting strong results. The results are poor, so the trader finds another reason to keep the stock. Which bias is this?',
 ['Confirmation bias', 'Projection bias', 'Herd mentality', 'Winner\'s curse'],
 'The decision came first, and the trader then searched for facts to support it. It is also called my side bias.'],
['bias', 'The "endowment effect" is another name for:',
 ['Ownership bias', 'Anchoring', 'Loss aversion', 'Projection bias'],
 'We place a higher value on things because we own them, and so hold positions that we would not buy today.'],
['bias', 'The market has risen strongly for two years. An investor assumes it will do the same for the next twenty and ignores earlier crashes. Which bias is this?',
 ['Projection bias', 'Anchoring', 'Ownership bias', 'Winner\'s curse'],
 'Projection bias stretches the recent past into the distant future and ignores the distant past.'],
['bias', 'Who said that the market is a voting machine in the short run but a weighing machine in the long run?',
 ['Benjamin Graham', 'Warren Buffett', 'Peter Lynch', 'John Templeton'],
 'In the short run popularity moves prices. In the long run the real worth of the business does.'],
['bias', 'What is the main lesson of Benjamin Graham\'s story of Mr. Market?',
 ['Use his mispricing as an opportunity and do not adopt his emotions', 'Follow his daily price, because it reflects all known information', 'Avoid investing whenever his prices change too often', 'Sell your share to him whenever his price falls'],
 'Mr. Market\'s quotes are often driven by mood. A sensible investor acts only when the price is attractive.'],
['bias', '"Invest at the point of maximum pessimism" is a quote by:',
 ['John Templeton', 'Charlie Munger', 'David Dreman', 'Walter Schloss'],
 'When pessimism is at its highest, prices are often well below intrinsic value.'],
// ---------- liquidity
['liq', 'Free float shares are the shares held by:',
 ['Non-promoter shareholders', 'Promoter shareholders', 'All shareholders together', 'Foreign investors only'],
 'Promoter shares are usually not available for trading, so liquidity is measured on the rest.'],
['liq', 'The traded value turnover ratio is the traded value of the shares divided by the:',
 ['Market capitalisation of the company', 'Number of free float shares', 'Book value of the company', 'Total sales of the company'],
 'Value is divided by value. The stock turnover ratio divides number of shares by number of free float shares.'],
['liq', 'The stock turnover ratio is the number of shares traded in a period divided by the:',
 ['Number of outstanding free float shares', 'Number of shares held by promoters', 'Market capitalisation of the company', 'Number of buyers and sellers'],
 'The period used is mostly one year, and only non-promoter shares are counted.'],
],
cases: [
{ id: 'A', t: 'ret',
  text: '<p><b>Case study.</b> Neha buys 200 shares at Rs 100 each and pays a commission of Rs 50. During the holding period she receives a total dividend of Rs 3 per share. After exactly 2 years she sells all the shares at Rs 125 each and pays a commission of Rs 50.</p>',
  qs: [
  ['What is Neha\'s total cost of investment?', ['Rs 20,050', 'Rs 20,000', 'Rs 19,950', 'Rs 20,100'],
   '200 × 100 + 50 = Rs 20,050. The commission on sale is taken out of the sale proceeds. It is not part of the purchase cost.'],
  ['What is her holding period return?', ['27.43%', '24.44%', '24.69%', '28.00%'],
   'Sale proceeds = 200 × 125 − 50 = 24,950. Dividend = 600. Total = 25,550. Return = 25,550 ÷ 20,050 − 1 = 27.43%. Leaving out the dividend gives the wrong answer 24.44%.'],
  ['What is her CAGR, ignoring the timing of the dividend?', ['12.89%', '13.72%', '27.43%', '11.55%'],
   '(25,550 ÷ 20,050)<sup>1/2</sup> − 1 = 1.2743<sup>0.5</sup> − 1 = 12.89%. Simply dividing 27.43% by 2 gives 13.72%, which is the simple annualised return.'],
  ['The dividend came in two parts on known dates. Which method gives the most accurate annual return?', ['XIRR, using the date of each cash flow', 'CAGR, using only the first and last value', 'Simple annualised return, using the months held', 'Holding period return, using the total dividend'],
   'XIRR considers the exact date of every cash flow, so it handles dividends received in between.']]},
{ id: 'B', t: 'adj',
  text: '<p><b>Case study.</b> The risk-free rate is 6% and the market return is 12%.</p><table><tr><th></th><th class="n">Fund P</th><th class="n">Fund Q</th></tr><tr><td>Return</td><td class="n">16%</td><td class="n">13%</td></tr><tr><td>Standard deviation</td><td class="n">20%</td><td class="n">10%</td></tr><tr><td>Beta</td><td class="n">1.25</td><td class="n">0.80</td></tr></table>',
  qs: [
  ['What is the Sharpe ratio of Fund P?', ['0.50', '0.80', '8.00', '0.20'],
   '(16 − 6) ÷ 20 = 0.50. Using 16 ÷ 20 = 0.80 forgets to subtract the risk-free rate.'],
  ['What is the Jensen\'s Alpha of Fund Q?', ['2.20%', '7.00%', '2.50%', '1.00%'],
   'CAPM return = 6 + 0.80 × (12 − 6) = 10.8%. Alpha = 13 − 10.8 = 2.2%.'],
  ['Based on the Treynor ratio, which fund performed better?', ['Fund Q, with 8.75 against 8.00', 'Fund P, with 8.75 against 8.00', 'Fund P, with 12.80 against 16.25', 'Both funds, with an equal ratio'],
   'P: (16 − 6) ÷ 1.25 = 8.00. Q: (13 − 6) ÷ 0.80 = 8.75. Higher is better.'],
  ['Kabir will put nearly all his savings in one of these funds and holds nothing else. Which measure should he use, and which fund does it favour?', ['Sharpe ratio, which favours Fund Q', 'Sharpe ratio, which favours Fund P', 'Treynor ratio, which favours Fund P', 'Jensen\'s Alpha, which favours Fund Q'],
   'Kabir is not diversified, so total risk matters. Sharpe: P = 0.50, Q = 7 ÷ 10 = 0.70. Fund Q is better.']]},
{ id: 'C', t: 'risk',
  text: '<p><b>Case study.</b> Ravi holds a callable bond rated AAA. It pays an 8% coupon every year and has 4 years left. Interest rates for similar bonds have now fallen to 7%. Inflation is 5.5%.</p>',
  qs: [
  ['What is the likely effect on the market price of Ravi\'s bond?', ['It rises, because its coupon is above the market rate', 'It falls, because its coupon is above the market rate', 'It stays the same, because the coupon is fixed', 'It falls, because inflation is above zero'],
   'Bond prices and interest rates move in opposite directions. Buyers will pay more for an 8% coupon when the market offers 7%.'],
  ['The company may now repay this bond early and issue a new one at 7%. Which risk is this for Ravi?', ['Call risk', 'Credit risk', 'Liquidity risk', 'Political risk'],
   'Call risk is the possibility of a bond being redeemed before maturity. It is most common when rates fall.'],
  ['What is the approximate real return on the coupon?', ['2.5%', '1.5%', '13.5%', '−2.5%'],
   '8% − 5.5% = 2.5%. The coupon belongs to his bond, so use 8% and not the market rate of 7%.'],
  ['Later the bond\'s rating is cut to BBB, with no change in market rates. What is the most likely result?', ['Price falls, as investors want a higher yield for more credit risk', 'Price rises, as investors want a higher yield for more credit risk', 'Price stays the same, as the coupon is still 8%', 'Coupon rises, as the bond now carries more credit risk'],
   'The coupon is fixed. To give new buyers a higher yield, the price has to fall.']]},
],
gens: [
{ t: 'ret', f() { // holding period return
  const n = rnd(50, 400, 50), b = rnd(40, 300, 10), s = b + rnd(5, 60, 5), d = rnd(1, 6), c = rnd(20, 100, 10);
  const cost = n * b + c, back = n * s - c + n * d, r = (back / cost - 1) * 100;
  return { q: `An investor buys ${n} shares at ${rs(b)} and sells them at ${rs(s)}. Commission is ${rs(c)} on each transaction. The dividend received is ${rs(d)} per share. What is the holding period return?`,
    o: [pc(r), pc(((n * s - c) / cost - 1) * 100), pc(((back + 2 * c) / (n * b - c) - 1) * 100), pc((1 - cost / back) * 100)],
    ex: `Cost = ${n} × ${b} + ${c} = ${rs(cost)}. Money back = ${n} × ${s} − ${c} + dividend ${rs(n * d)} = ${rs(back)}. Return = ${rs(back)} ÷ ${rs(cost)} − 1 = ${pc(r)}.` } } },
{ t: 'ret', f() { // simple annualised
  const m = [5, 8, 9, 15, 18, 20, 30][rnd(0, 6)], h = rnd(6, 45);
  return { q: `An investment earned a holding period return of ${h}% over ${m} months. What is the simple annualised return?`,
    o: [pc(h / m * 12), pc(h * m / 12), pc(h / m), pc(((1 + h / 100) ** (12 / m) - 1) * 100)],
    ex: `${h} ÷ ${m} × 12 = ${pc(h / m * 12)}. The compounded figure would be ${pc(((1 + h / 100) ** (12 / m) - 1) * 100)}, but the question asks for the simple one.` } } },
{ t: 'ret', f() { // CAGR
  const y = rnd(3, 9), b = rnd(10, 90, 5) * 1000, e = Math.round(b * rnd(140, 320, 5) / 100), g = ((e / b) ** (1 / y) - 1) * 100, tot = (e / b - 1) * 100;
  return { q: `An investment of ${rs(b)} grows to ${rs(e)} in ${y} years. What is the CAGR?`,
    o: [pc(g), pc(tot / y), pc(((e / b) ** (1 / (y + 1)) - 1) * 100), pc(((e / b) ** (1 / (y - 1)) - 1) * 100)],
    ex: `(${rs(e)} ÷ ${rs(b)})<sup>1/${y}</sup> − 1 = ${(e / b).toFixed(3)}<sup>1/${y}</sup> − 1 = ${pc(g)}. Dividing the total return by ${y} gives ${pc(tot / y)}, which ignores compounding. In Excel: =(${e}/${b})^(1/${y})-1` } } },
{ t: 'risk', f() { // real return
  const c = rnd(12, 20) / 2, i = rnd(6, 22) / 2;
  return { q: `A bond pays a coupon of ${c}% and inflation is ${i}%. What is the approximate real rate of return?`,
    o: [pc(c - i, 1), pc(c + i, 1), pc(i - c, 1), pc(c, 1)],
    ex: `Real return is about ${c} − ${i} = ${pc(c - i, 1)}.${c < i ? ' It is negative, so the investor loses purchasing power although the issuer pays in full.' : ''}` } } },
{ t: 'meas', f() { // beta
  const b = rnd(4, 19) / 10, m = rnd(4, 20) * (Math.random() < .4 ? -1 : 1);
  return { q: `A stock has a beta of ${b.toFixed(1)}. If the market return is ${pc(m, 0)}, what return would beta suggest for the stock?`,
    o: [pc(b * m, 1), pc(m / b, 1), pc(m + b, 1), pc(-b * m, 1)],
    ex: `${b.toFixed(1)} × ${pc(m, 0)} = ${pc(b * m, 1)}. Beta works in both directions, so it also multiplies market falls.` } } },
{ t: 'meas', f() { // CAPM
  const f = rnd(5, 8), m = f + rnd(4, 9), b = rnd(6, 18) / 10, r = f + b * (m - f);
  return { q: `The risk-free rate is ${f}%, the market return is ${m}% and the beta of a stock is ${b.toFixed(1)}. What is the expected return under CAPM?`,
    o: [pc(r), pc(f + b * m), pc(b * m), pc(b * (m - f))],
    ex: `${f} + ${b.toFixed(1)} × (${m} − ${f}) = ${pc(r)}. The usual mistake is to multiply beta by the full market return instead of the market risk premium.` } } },
{ t: 'meas', f() { // sample SD
  const a = rnd(8, 20), k = rnd(2, 9), v = shuf([a - k, a, a + k]), p = k * Math.sqrt(2 / 3);
  return { q: `The yearly returns of a fund were ${v.join('%, ')}%. What is the sample standard deviation?`,
    o: [pc(k), pc(p), pc(k * k), pc(2 * k)],
    ex: `Average = ${a}. Squared differences add up to ${2 * k * k}. Divide by n − 1 = 2 to get ${k * k}, and the square root is ${pc(k)}. Dividing by 3 instead of 2 gives the wrong answer ${pc(p)}.` } } },
{ t: 'meas', f() { // VaR
  const s = [1, 5, 10][rnd(0, 2)], v = rnd(6, 15), a = rnd(10, 90, 10);
  return { q: `The one-month VaR (${s}%) of a portfolio of Rs ${a} lakh is ${v}%. Which statement is correct?`,
    o: [`With ${100 - s}% confidence, the loss in a month will not exceed Rs ${+(a * v / 100).toFixed(2)} lakh`, `With ${s}% confidence, the loss in a month will not exceed Rs ${+(a * v / 100).toFixed(2)} lakh`, `With ${100 - v}% confidence, the loss in a month will not exceed Rs ${+(a * s / 100).toFixed(2)} lakh`, `With ${100 - s}% confidence, the loss in a month will be at least Rs ${+(a * v / 100).toFixed(2)} lakh`],
    ex: `The ${s}% is the significance level, so confidence is ${100 - s}%. The loss limit is ${v}% of Rs ${a} lakh = Rs ${+(a * v / 100).toFixed(2)} lakh.` } } },
{ t: 'adj', f() { // Jensen
  const f = rnd(5, 7), m = f + rnd(5, 8), b = rnd(7, 15) / 10, e = f + b * (m - f), r = Math.round(e) + rnd(-2, 4);
  return { q: `A portfolio returned ${r}%. The risk-free rate is ${f}%, the market return is ${m}% and the portfolio beta is ${b.toFixed(1)}. What is Jensen's Alpha?`,
    o: [pc(r - e), pc(r - m), pc(r - f), pc(r - (f + b * m))],
    ex: `CAPM return = ${f} + ${b.toFixed(1)} × (${m} − ${f}) = ${pc(e)}. Alpha = ${r} − ${e.toFixed(2)} = ${pc(r - e)}.` } } },
{ t: 'adj', f() { // Sharpe
  const f = rnd(5, 7), r = rnd(11, 22), s = rnd(8, 25), b = rnd(7, 16) / 10;
  return { q: `A fund returned ${r}% with a standard deviation of ${s}% and a beta of ${b.toFixed(1)}. The risk-free rate is ${f}%. What is its Sharpe ratio?`,
    o: [((r - f) / s).toFixed(2), (r / s).toFixed(2), ((r - f) / b).toFixed(2), (s / (r - f)).toFixed(2)],
    ex: `(${r} − ${f}) ÷ ${s} = ${((r - f) / s).toFixed(2)}. Dividing by beta would give the Treynor ratio.` } } },
{ t: 'adj', f() { // Treynor
  const f = rnd(5, 7), r = rnd(11, 22), s = rnd(8, 25), b = rnd(6, 16) / 10;
  return { q: `A fund returned ${r}% with a standard deviation of ${s}% and a beta of ${b.toFixed(1)}. The risk-free rate is ${f}%. What is its Treynor ratio?`,
    o: [((r - f) / b).toFixed(2), (r / b).toFixed(2), ((r - f) / s).toFixed(2), ((r - f) * b).toFixed(2)],
    ex: `(${r} − ${f}) ÷ ${b.toFixed(1)} = ${((r - f) / b).toFixed(2)}. Dividing by standard deviation would give the Sharpe ratio.` } } },
{ t: 'liq', f() { // stock turnover
  const n = rnd(10, 60, 5), p = rnd(40, 75, 5), t = rnd(2, 16), fl = n * (100 - p) / 100;
  return { q: `A company has ${n} crore shares, of which promoters hold ${p}%. During the year, ${t} crore shares were traded. What is the stock turnover ratio?`,
    o: [(t / fl).toFixed(2), (t / n).toFixed(2), (t / (n * p / 100)).toFixed(2), (fl / t).toFixed(2)],
    ex: `Free float = ${100 - p}% of ${n} = ${+fl.toFixed(2)} crore. Ratio = ${t} ÷ ${+fl.toFixed(2)} = ${(t / fl).toFixed(2)}. Promoter shares are left out.` } } },
],
widgets() {
  const on = (ids, f) => ids.forEach(i => $(i).addEventListener('input', f));
  // 1. simple annualised vs CAGR
  const w1 = plot('#w1', 96, w => {
    const T = +$('#r1').value, n = +$('#r2').value, a = T / n, c = ((1 + T / 100) ** (1 / n) - 1) * 100, x0 = 132, W = Math.max(40, w - x0 - 66), k = W / Math.max(a, c);
    const bar = (y, l, v, col) => `<text x="0" y="${y + 15}">${l}</text><path d="M${x0} ${y}h${Math.max(4, v * k) - 4}a4 4 0 0 1 4 4v12a4 4 0 0 1 -4 4h-${Math.max(4, v * k) - 4}z" fill="${css(col)}"/><text class="b" x="${x0 + v * k + 8}" y="${y + 15}">${pc(v, 1)}</text>`;
    return bar(14, 'Simple annualised', a, 'warm') + bar(54, 'CAGR', c, 'accent') });
  const u1 = () => { $('#o1').textContent = $('#r1').value + '%'; $('#o2').textContent = $('#r2').value; w1() }; on(['#r1', '#r2'], u1); u1();
  // 2. bond price curve
  const price = y => { let p = 0; for (let t = 1; t <= 4; t++) p += 8 / (1 + y / 100) ** t; return p + 100 / (1 + y / 100) ** 4 };
  const M = { l: 44, r: 14, t: 12, b: 40 }, X = (y, w) => M.l + (y - 4) / 8 * (w - M.l - M.r), Y = (p, h) => M.t + (118 - p) / 34 * (h - M.t - M.b);
  const w2 = plot('#w2', 230, (w, h) => {
    const y = +$('#r3').value, p = price(y); let d = '', g = '';
    for (let i = 4; i <= 12; i += .25) d += (d ? 'L' : 'M') + X(i, w).toFixed(1) + ' ' + Y(price(i), h).toFixed(1);
    [90, 100, 110].forEach(v => g += `<line x1="${M.l}" x2="${w - M.r}" y1="${Y(v, h)}" y2="${Y(v, h)}" stroke="${css('line')}"/><text x="${M.l - 8}" y="${Y(v, h) + 4}" text-anchor="end">${v}</text>`);
    [4, 6, 8, 10, 12].forEach(v => g += `<text x="${X(v, w)}" y="${h - 22}" text-anchor="middle">${v}%</text>`);
    const right = y > 8;
    return g + `<text x="${(w + M.l) / 2}" y="${h - 3}" text-anchor="middle">Market interest rate</text><path d="${d}" fill="none" stroke="${css('accent')}" stroke-width="2"/><circle cx="${X(y, w)}" cy="${Y(p, h)}" r="6" fill="${css('accent')}" stroke="${css('surface')}" stroke-width="2"/><text class="b" x="${X(y, w) + (y > 11 ? -10 : 10)}" y="${Y(p, h) - 11}" text-anchor="${y > 11 ? 'end' : 'start'}">Rs ${p.toFixed(2)}</text>` });
  const u2 = () => { const y = +$('#r3').value, p = price(y); $('#o3').textContent = y + '%'; $('#s2').textContent = y > 8 ? `The market pays more than this bond's 8%, so its price drops to Rs ${p.toFixed(2)}.` : y < 8 ? `The market pays less than this bond's 8%, so its price rises to Rs ${p.toFixed(2)}.` : 'The market rate equals the coupon, so the bond trades at its face value of Rs 100.'; w2() };
  on(['#r3'], u2); u2();
  $('#w2').addEventListener('pointermove', e => { const b = $('#w2').getBoundingClientRect(), y = 4 + (e.clientX - b.left - M.l) / (b.width - M.l - M.r) * 8; $('#r3').value = Math.min(12, Math.max(4, y)); u2() });
  // 3. diversification
  plot('#w3', 220, (w, h) => {
    const l = 10, r = w - 10, b = h - 34, fl = 128, f = t => fl - 100 * Math.exp(-t * 5), x = t => l + t * (r - l); let d = '';
    for (let t = 0; t <= 1.001; t += .02) d += (d ? 'L' : 'M') + x(t).toFixed(1) + ' ' + f(t).toFixed(1);
    return `<rect x="${l}" y="${fl}" width="${r - l}" height="${b - fl}" fill="${css('accent')}" opacity=".16"/><path d="${d}L${r} ${fl}L${l} ${fl}Z" fill="${css('warm')}" opacity=".2"/><path d="${d}" fill="none" stroke="${css('warm')}" stroke-width="2"/><line x1="${l}" x2="${r}" y1="${fl}" y2="${fl}" stroke="${css('accent')}" stroke-width="2"/><line x1="${l}" x2="${r}" y1="${b}" y2="${b}" stroke="${css('line')}"/>
    <text class="b" x="${x(.2)}" y="62">Unsystematic risk</text><text x="${x(.2)}" y="80">shrinks as you add different stocks</text><text class="b" x="${l + 14}" y="${fl + 26}">Systematic risk</text><text x="${l + 14}" y="${fl + 44}">stays, however many you hold</text><text x="${w / 2}" y="${h - 10}" text-anchor="middle">Number of different stocks held</text>` })();
  // 4. VaR
  plot('#w4', 200, (w, h) => {
    const b = h - 40, pad = 10, x = z => pad + (z + 3.4) / 6.8 * (w - 2 * pad), y = z => b - Math.exp(-z * z / 2) * 140, cut = -2.33; let d = '', a = `M${x(-3.4)} ${b}`;
    for (let z = -3.4; z <= 3.41; z += .05) d += (d ? 'L' : 'M') + x(z).toFixed(1) + ' ' + y(z).toFixed(1);
    for (let z = -3.4; z <= cut; z += .03) a += `L${x(z).toFixed(1)} ${y(z).toFixed(1)}`;
    return `<path d="${d}L${x(3.4)} ${b}L${x(-3.4)} ${b}Z" fill="${css('accent')}" opacity=".14"/><path d="${d}" fill="none" stroke="${css('accent')}" stroke-width="2"/><path d="${a}L${x(cut)} ${b}Z" fill="${css('warm')}"/><line x1="${pad}" x2="${w - pad}" y1="${b}" y2="${b}" stroke="${css('line')}"/><line x1="${x(cut)}" x2="${x(cut)}" y1="${b - 80}" y2="${b}" stroke="${css('warm')}" stroke-width="2"/>
    <text class="b" x="${pad}" y="${b - 106}">1% chance</text><text x="${pad}" y="${b - 90}">loss above 12%</text><text class="b" x="${x(0)}" y="${b - 36}" text-anchor="middle">99% of outcomes</text><text x="${x(0)}" y="${b - 18}" text-anchor="middle">better than −12%</text><text x="${x(cut)}" y="${b + 18}" text-anchor="middle">−12%</text><text x="${x(2.2)}" y="${b + 18}" text-anchor="middle">Gains</text>` })();
  // 5. beta
  const w5 = plot('#w5', 138, w => {
    const m = +$('#r5').value, x0 = 70, W = w - x0, mid = x0 + W / 2, k = (W / 2 - 58) / 28;
    return [.6, 1, 1.4].map((b, i) => { const v = b * m, y = 14 + i * 40, L = Math.abs(v) * k, s = v < 0 ? -1 : 1, q = Math.min(4, L);
      return `<text x="0" y="${y + 15}">Beta ${b.toFixed(1)}</text>${L ? `<path d="M${mid} ${y}h${s * (L - q)}q${s * q} 0 ${s * q} ${q}v${20 - 2 * q}q0 ${q} ${-s * q} ${q}h${-s * (L - q)}z" fill="${css('accent')}"/>` : ''}<text class="b" x="${mid + s * (L + 8)}" y="${y + 15}" text-anchor="${s < 0 ? 'end' : 'start'}">${v > 0 ? '+' : ''}${pc(v, 1)}</text>` }).join('') + `<line x1="${mid}" x2="${mid}" y1="4" y2="126" stroke="${css('soft')}"/>` });
  const u5 = () => { const v = +$('#r5').value; $('#o5').textContent = (v > 0 ? '+' : '') + pc(v, 0); w5() }; on(['#r5'], u5); u5();
  // 6. margin of safety
  plot('#w6', 92, w => {
    const k = w / 100, p = 70 * k;
    return `<rect x="0" y="30" width="${p - 2}" height="24" rx="4" fill="${css('accent')}"/><rect x="${p}" y="30" width="${w - p}" height="24" rx="4" fill="${css('warm')}" opacity=".45"/><text class="b" x="0" y="20">Price paid: Rs 70</text><text class="b" x="${w}" y="20" text-anchor="end">Margin: Rs 30</text><text x="${w}" y="76" text-anchor="end">Intrinsic value: Rs 100</text>` })();
}
};
