// In every question the FIRST option is the correct one. The page shuffles them.
const sg = n => (n > 0 ? 'Gain of ' : n < 0 ? 'Loss of ' : 'No gain or loss, ') + rs(Math.abs(n));
const CH = {
id: 'ch2',
topics: {
  basic: ['What securities are', '#basics'],
  debt: ['Equity, debt and in between', '#debt'],
  cross: ['Products that cross the border', '#cross'],
  fund: ['Funds, structured products, commodities', '#funds'],
  prim: ['Primary market', '#primary'],
  sec: ['Secondary market', '#secondary'],
  who: ['Who does what', '#people'],
  txn: ['Transactions and demat', '#trades'],
},
bank: [
// ---------- basics
['basic', 'As per the Securities Contracts (Regulation) Act (SCRA), the term securities includes which of the following?',
 ['All of the other three', 'Government securities', 'Derivatives', 'Shares, scrips or bonds'],
 'Workbook sample question 1. Section 2(h) of the SCRA includes all of these, along with mutual fund units and Electronic Gold Receipts.'],
['basic', 'Which of these is specifically excluded from the definition of securities under the SCRA?',
 ['Unit linked insurance policies', 'Units of a mutual fund', 'Security receipts', 'Electronic Gold Receipts'],
 'A ULIP combines a benefit on the life of a person with investment and is issued by an insurer, so it is not a security.'],
['basic', 'A company issues a 10-year bond, but an investor wants to exit after six months. What makes this possible?',
 ['An active secondary market for the bond', 'A fresh issue in the primary market', 'A rise in the coupon of the bond', 'A refund by the stock exchange'],
 'The investor sells to another investor, and the issuer still keeps the money for 10 years. This is how a long-term security effectively becomes short-term.'],
['basic', 'In securities markets, what does liquidity mean?',
 ['Ease of buying and selling at close to market prices', 'The amount of cash held by the issuer', 'Certainty of earning a fixed return', 'The time left until the security matures'],
 'Liquidity comes from having many buyers and many sellers in the market.'],
['basic', 'Which statement about the transfer of a security in the secondary market is correct?',
 ['It does not affect the funds already raised by the issuer', 'It requires the issuer to repay the first investor', 'It gives fresh capital to the issuer', 'It cancels the old security and creates a new one'],
 'Only the holder changes. The issuer received its money at the time of the primary issue.'],
['basic', 'Which market participants are the "borrowers" or seekers of funds?',
 ['Those who sell new securities to raise money', 'Those who buy new securities to earn a return', 'Those who provide the trading infrastructure', 'Those who regulate the market processes'],
 'Issuers sell securities to raise funds. Buyers of securities are the providers of funds.'],
// ---------- debt, preference
['debt', 'Where the entire face value of the debenture is converted into equity shares, it is known as:',
 ['Fully Convertible Debenture', 'Partly Convertible Debenture', 'Optionally Convertible Debenture', 'Non-Convertible Debenture'],
 'Workbook sample question 2. In a partly convertible debenture, only a portion becomes equity.'],
['debt', 'In an optionally convertible debenture, who decides whether to convert it into equity shares?',
 ['The debenture holder', 'The issuing company', 'The stock exchange', 'The credit rating agency'],
 'The choice lies with the debenture holder, subject to the terms of conversion fixed at the time of issue.'],
['debt', 'Why do convertible debentures usually carry a lower coupon than pure debt instruments?',
 ['The investor may also gain when they become equity shares', 'They are always secured by the assets of the company', 'They are guaranteed by the clearing corporation', 'The investor has voting rights from the first day'],
 'The expected return comes from the coupon and the possible rise in the share value, so a lower coupon is acceptable.'],
['debt', 'What is the disadvantage of issuing convertible debentures for the existing equity shareholders?',
 ['Their proportionate holding falls on conversion', 'Their shares get converted into debentures', 'Their dividend becomes a fixed amount', 'Their shares lose voting rights on conversion'],
 'New shares are issued on conversion, so each old shareholder owns a smaller percentage. This is dilution.'],
['debt', 'In which way do preference shares resemble debt?',
 ['The rate of dividend is pre-determined', 'The payment is a legal obligation like interest', 'The holders are creditors of the company', 'The payment is made before calculating tax'],
 'Preference dividend has a fixed rate, but it is paid from profit after tax and is not an obligation. The holders are shareholders, not creditors.'],
['debt', 'A company skipped its preference dividend last year. Under which type of preference share will the unpaid dividend be carried forward?',
 ['Cumulative', 'Non-cumulative', 'Convertible', 'Partly convertible'],
 'In cumulative preference shares the unpaid dividend accumulates. In non-cumulative ones it lapses.'],
['debt', 'A company is being wound up. Who among these is paid last?',
 ['Equity shareholders', 'Preference shareholders', 'Secured debenture holders', 'Unsecured debenture holders'],
 'Lenders are paid first, then preference shareholders. Equity shareholders get whatever remains.'],
['debt', 'Commercial papers are short-term instruments issued by:',
 ['Companies with a high credit rating', 'The Government of India', 'Banks accepting deposits', 'Stock exchanges'],
 'The government issues Treasury bills and banks issue certificates of deposit. All three are for periods of up to one year.'],
// ---------- cross border
['cross', 'An Indian company issues a bond in the US, denominated in US dollars. This is a:',
 ['Foreign bond', 'Euro bond', 'Domestic bond', 'Masala bond'],
 'It is issued outside the home country, in the local currency of the place of issue. That makes it a foreign bond.'],
['cross', 'A company issues a US dollar bond in Kuwait. This is a Euro bond because:',
 ['The currency is not the local currency of the country of issue', 'The bond can be converted into euros on maturity', 'Kuwaiti bonds are regulated by European authorities', 'The currency is the home currency of the issuer'],
 'The local currency is the Kuwaiti dinar. Euro bonds have no link with Europe or with the euro.'],
['cross', 'What is a Masala bond?',
 ['A rupee-denominated bond issued outside India', 'A dollar-denominated bond issued in India', 'A rupee-denominated bond issued in India', 'A dollar-denominated bond issued by an Indian company'],
 'It is a Euro bond in Indian rupees. The first was issued in November 2014 by the International Finance Corporation.'],
['cross', 'In a Masala bond, who bears the risk of a fall in the value of the rupee?',
 ['The foreign investor', 'The issuer', 'The stock exchange', 'The Reserve Bank of India'],
 'The issuer pays in rupees, so the investor receives less in their own currency if the rupee falls.'],
['cross', 'An Indian company has issued dollar bonds. If the dollar appreciates against the rupee, the company will need:',
 ['More rupees to repay the bond', 'Fewer rupees to repay the bond', 'The same amount of rupees', 'More dollars to repay the bond'],
 'The dollar amount is fixed, but each dollar now costs more rupees. The currency risk is on the issuer.'],
['cross', 'Holders of depository receipts have the right to:',
 ['Dividend and capital appreciation, but not voting', 'Dividend and voting, but not capital appreciation', 'Voting and capital appreciation, but not dividend', 'Dividend, capital appreciation and voting'],
 'DR holders share in the economic benefits. Voting rights are under consideration by SEBI, as per the workbook.'],
['cross', 'A depository receipt is called unsponsored when:',
 ['The shares are delivered by an investor and not by the company', 'The shares are delivered by the company and not by an investor', 'The receipt is not backed by any shares', 'The receipt is listed on more than one exchange'],
 'Unsponsored DRs are normally traded only in OTC markets. Sponsored ones, started by the company, can be listed.'],
['cross', 'Which depository receipts can be traded in more than one country?',
 ['Global Depository Receipts', 'American Depository Receipts', 'Indian Depository Receipts', 'Hong Kong Depository Receipts'],
 'ADRs, IDRs and HKDRs belong to one country. GDRs are often issued in European Union states, as they share common regulations.'],
['cross', 'Who can invest in Indian Depository Receipts (IDRs)?',
 ['Only resident Indian investors', 'Only foreign portfolio investors', 'Only qualified institutional buyers', 'Both residents and non-residents'],
 'SEBI\'s guidelines limit IDRs to resident Indians. There is also a one-year lock-in on converting them into shares.'],
['cross', 'A Foreign Currency Convertible Bond (FCCB) has been converted into equity shares. In which currency is the dividend paid?',
 ['Indian rupees', 'The foreign currency of the bond', 'Euros', 'The currency chosen by the investor'],
 'Interest and principal are in foreign currency. After conversion the holder owns Indian shares, so dividend is in rupees.'],
// ---------- funds, structured, commodities
['fund', 'How many stocks does the Sensex have?',
 ['30', '40', '50', '100'],
 'Sensex (BSE) has 30, SX40 (MSEI) has 40 and Nifty 50 (NSE) has 50.'],
['fund', 'In an index weighted by market capitalisation, which company has the greatest effect on the index?',
 ['The one with the largest market value', 'The one with the highest share price', 'The one that pays the highest dividend', 'The one that was added most recently'],
 'The weight depends on the market value, which is the share price multiplied by the number of shares. A high price alone is not enough.'],
['fund', 'Units of which type of mutual fund scheme must be listed on a stock exchange?',
 ['Closed-ended schemes', 'Open-ended schemes', 'All mutual fund schemes', 'No mutual fund schemes'],
 'A closed-ended fund has a fixed number of units and does not buy them back at any time, so listing gives investors a way to exit.'],
['fund', 'How does an ETF differ from an index fund?',
 ['Its units trade on an exchange at real-time prices', 'It is actively managed to beat the index', 'It does not hold any of the underlying assets', 'It can be bought only by institutional investors'],
 'Both follow an index passively. ETF units are traded on an exchange like shares, even one unit at a time.'],
['fund', 'Why are the expense ratios of ETFs typically lower than those of mutual fund schemes?',
 ['They are passively managed', 'They are exempt from SEBI regulation', 'They invest only in government bonds', 'They have a fixed number of investors'],
 'Following an index needs no stock-picking team, so the costs are lower.'],
['fund', 'What does a warrant give to its holder?',
 ['The right to buy shares of the issuer later at a pre-determined price', 'The obligation to buy shares of the issuer later at the market price', 'The right to sell shares of the issuer later at a pre-determined price', 'The right to receive a fixed dividend from the issuer every year'],
 'It is a right and not an obligation, and the company itself issues it.'],
['fund', 'An Equity Linked Debenture offers capital protection. Which risk does the investor still carry?',
 ['Credit risk of the issuer', 'Full loss if the equity market falls', 'Risk of paying extra margin', 'Risk of losing voting rights'],
 'The protection works only if the issuer pays. That is why ELDs are credit rated.'],
['fund', 'How does an Equity Linked Debenture give both capital protection and equity participation?',
 ['Most of the money goes into bonds and the balance into options', 'Most of the money goes into shares and the balance into gold', 'All the money goes into shares with a guarantee from SEBI', 'All the money goes into bonds that pay a higher coupon'],
 'The bonds grow back to the original amount, while the options give exposure to the rise in equity.'],
['fund', 'Securities backed by the cash flows from home loans are known as:',
 ['Mortgage Backed Securities', 'Commodity Linked Debentures', 'Real Estate Investment Trusts', 'Equity Linked Debentures'],
 'MBS are backed by home loans. ABS are backed by other receivables, such as auto loans. A REIT owns property and is not backed by loans.'],
['fund', 'A REIT must invest at least what share of its assets in completed, income-generating properties?',
 ['80%', '50%', '60%', '95%'],
 'The same 80% minimum applies to InvITs, for completed and revenue-generating infrastructure projects.'],
['fund', 'Which of these is a soft commodity?',
 ['Pulses', 'Silver', 'Crude oil', 'Copper'],
 'Soft commodities are grown. Hard commodities, such as metals and crude oil, are mined or extracted.'],
['fund', 'Why is a gold bar a commodity, while gold jewellery is not?',
 ['Bars of equal weight and quality are interchangeable, but jewellery designs differ', 'Bars are always purer than the gold used in making jewellery', 'Bars are sold by banks, but jewellery is sold by shops', 'Bars can be exported, but jewellery can be sold only in India'],
 'A commodity is homogenous. A buyer does not mind which bar they get, but will prefer one design over another.'],
// ---------- primary
['prim', 'In an eligible IPO, what is the minimum share that should be allocated to retail investors?',
 ['35%', '50%', '15%', '60%'],
 'At least 35% goes to retail investors and at most 50% to qualified institutional buyers. Others can get the balance.'],
['prim', 'An anchor investor was allocated shares at Rs 250. The final issue price is Rs 235. What happens?',
 ['No refund is made to the anchor investor', 'The anchor investor gets a refund of Rs 15 per share', 'The anchor investor gets extra shares for the difference', 'The anchor investor pays Rs 15 more per share'],
 'Anchors pay more if the final price is higher, but do not get anything back if it is lower.'],
['prim', 'What is the minimum application value for an anchor investor?',
 ['Rs 10 crore', 'Rs 2 lakh', 'Rs 1 crore', 'Rs 50 crore'],
 'An anchor investor is a QIB applying for Rs 10 crore or more in a book-built public issue. Rs 2 lakh is the limit for a retail investor.'],
['prim', 'In an offer for sale (OFS), who receives the proceeds?',
 ['The existing shareholders who sell their shares', 'The company whose shares are sold', 'The stock exchange on which it is listed', 'The underwriters of the issue'],
 'No new shares are created, so the share capital does not change and the company gets nothing.'],
['prim', 'A listed company sells new shares only to Qualified Institutional Buyers through a private placement. This is called a:',
 ['Qualified Institutional Placement', 'Follow-on Public Offer', 'Rights issue', 'Preferential issue'],
 'A QIP is limited to QIBs. A preferential issue can be made to any select person or group.'],
['prim', 'Which of these is NOT an option for a shareholder who is offered rights shares?',
 ['Ask for free shares in place of the right', 'Buy the shares at the offered price', 'Transfer the right to another investor', 'Let the right lapse'],
 'Free shares come only through a bonus issue. A rights issue always has a price.'],
['prim', 'A company can issue bonus shares only if it has sufficient:',
 ['Retained earnings', 'Bank borrowings', 'New investors', 'Foreign currency'],
 'The value of the bonus shares is transferred from retained earnings to share capital. No cash comes in.'],
['prim', 'What is the main difference between sweat equity and ESOPs?',
 ['Sweat equity gives shares as a reward, while ESOPs give an option to buy shares later', 'Sweat equity gives an option to buy shares later, while ESOPs give shares as a reward', 'Sweat equity is for listed companies, while ESOPs are for unlisted companies', 'Sweat equity is issued to raise capital, while ESOPs are issued to repay debt'],
 'Both aim to motivate people to work in the interest of the company. Raising capital is not the main purpose of either.'],
['prim', 'A company that is already listed makes a fresh issue of shares to the public. This is called:',
 ['A follow-on public offer', 'An initial public offer', 'A private placement', 'A bonus issue'],
 'An IPO is the first sale to the public. Any later public offer by a listed company is an FPO.'],
['prim', 'As per the workbook, the number of investors in a private placement under the Companies Act, 2013 should not exceed:',
 ['50', '20', '100', '500'],
 'The workbook states fifty. Some other sources mention 200, so go by the workbook for this exam.'],
// ---------- secondary
['sec', 'On an exchange, the clearing corporation becomes the buyer to every seller and the seller to every buyer. This is called:',
 ['Novation', 'Arbitrage', 'Underwriting', 'Dematerialisation'],
 'Through novation, the clearing corporation guarantees the settlement and reduces counterparty risk.'],
['sec', 'What does clearing mean in the trade cycle?',
 ['Working out the net obligations of buyers and sellers', 'Delivering the shares and paying the money', 'Matching the orders of buyers and sellers', 'Converting physical shares into electronic form'],
 'Clearing finds out who owes what. Settlement is the next step, where shares and money actually move.'],
['sec', 'In an over-the-counter trade, who bears the risk that the other party may default?',
 ['The counterparties themselves', 'The clearing corporation', 'The stock exchange', 'The depository'],
 'OTC trades are negotiated and settled directly, so there is no settlement guarantee.'],
['sec', 'The initial margin collected by the clearing corporation is based on the concept of:',
 ['Value at Risk', 'Net Asset Value', 'Market capitalisation', 'Retained earnings'],
 'VaR estimates the possible loss on a position. The MTM margin covers the notional loss that has already happened.'],
['sec', 'How does an active secondary market help the primary market?',
 ['Investors buy new issues more willingly, as they can exit later', 'Issuers earn a fee on each trade between two investors', 'Issuers can change the price of shares already sold', 'Investors can return shares to the issuer at any time'],
 'The assurance of an exit encourages people to invest in new issues and supports capital formation.'],
// ---------- participants
['who', 'Which are the two depositories registered with SEBI in India?',
 ['NSDL and CDSL', 'NSE and BSE', 'SEBI and RBI', 'NSDL and MSEI'],
 'National Securities Depository Limited and Central Depository Services Limited. NSE, BSE and MSEI are stock exchanges.'],
['who', 'Through whom does an investor open an account with a depository?',
 ['A depository participant', 'A merchant banker', 'A clearing bank', 'An underwriter'],
 'A DP is the agent of the depository and the link with investors.'],
['who', 'Who looks after the securities and funds of large institutional clients, settles their trades and tracks corporate actions?',
 ['A custodian', 'A merchant banker', 'A clearing bank', 'An authorised person'],
 'Clients of custodians are typically banks, insurance companies and foreign portfolio investors.'],
['who', 'Which intermediary is the single point of contact for a company during a new issue?',
 ['Merchant banker', 'Depository participant', 'Custodian', 'Authorised person'],
 'The merchant banker helps to structure and price the issue, and co-ordinates with registrars, brokers, underwriters and others until listing.'],
['who', 'An underwriter makes a commitment only after the price of the issue is decided, with a clause to exit in certain events. This is:',
 ['Soft underwriting', 'Hard underwriting', 'Book building', 'Private placement'],
 'Hard underwriting is committed in the initial stages of the IPO, which carries more risk for the underwriter.'],
['who', 'An overseas investor wants exposure to Indian shares without registering with SEBI. Which instrument can they use?',
 ['Participatory Notes', 'Treasury bills', 'Indian Depository Receipts', 'Warehouse receipts'],
 'P-Notes are issued to such investors by foreign portfolio investors that are registered with SEBI.'],
['who', 'Hedge funds in India are registered under which category of Alternative Investment Funds?',
 ['Category III', 'Category I', 'Category II', 'They are not AIFs'],
 'Category III funds use complex strategies, including leverage and derivatives.'],
['who', 'A private equity fund that does not use leverage, except for daily operations, is registered as:',
 ['Category II AIF', 'Category I AIF', 'Category III AIF', 'A mutual fund'],
 'Category II covers funds that fit neither I nor III, such as private equity, real estate and distressed asset funds.'],
['who', 'What is the main service of a proxy advisory firm?',
 ['Advising investors on how to vote on company proposals', 'Managing the demat accounts of retail investors', 'Guaranteeing the settlement of trades', 'Placing buy and sell orders for its clients'],
 'Institutional investors hold many companies and cannot study every proposal, so they engage proxy advisors.'],
['who', 'Which statement about the Employee Provident Fund (EPF) is correct?',
 ['Employees have no say in how the fund is invested', 'Employees choose between equity and debt funds', 'Only the employer contributes to the fund', 'The interest rate is fixed for the whole career'],
 'Both employer and employee contribute, and the interest rate is decided yearly. Choice of funds is a feature of the NPS.'],
['who', 'Who certifies the quality of goods before a negotiable warehouse receipt is issued?',
 ['Quality assayers', 'Depository participants', 'Proxy advisors', 'Corporate treasuries'],
 'Assayers test purity, moisture, size and grade. Their certificates support fair pricing and loans against the goods.'],
// ---------- transactions
['txn', 'A "Tom" trade settles on:',
 ['The day after the trade day', 'The same day as the trade', 'Two business days after the trade day', 'The last day of the month'],
 'Cash is T+0, Tom (tomorrow) is T+1 and Spot is normally T+2.'],
['txn', 'Which settlement cycle do Indian stock exchanges follow for all stocks at present?',
 ['T+1', 'T+2', 'T+3', 'T+5'],
 'T+0 has also been introduced, but only as an option and for a specified set of shares.'],
['txn', 'What is the key difference between forwards and futures?',
 ['Futures are standardised and exchange traded, while forwards are customised and OTC', 'Futures are customised and OTC, while forwards are standardised and exchange traded', 'Futures give a right only, while forwards create an obligation on both sides', 'Futures are settled on the trade day, while forwards are settled the next day'],
 'Both create obligations on both parties. Only futures have the settlement guarantee and margins of a clearing corporation.'],
['txn', 'The buyer of a put option gets the:',
 ['Right to sell the underlying asset at the strike price', 'Right to buy the underlying asset at the strike price', 'Obligation to sell the underlying asset at the strike price', 'Obligation to buy the underlying asset at the strike price'],
 'Call is the right to buy and put is the right to sell. The obligation is always on the option seller.'],
['txn', 'What is the maximum loss for the buyer of a call option?',
 ['The premium paid', 'The strike price', 'The strike price minus the premium', 'There is no limit'],
 'If the market is below the strike price, the buyer simply does not exercise the option and loses only the premium.'],
['txn', 'A borrower pays a floating rate on a loan and wants a fixed cost instead. Which swap position is suitable?',
 ['Pay fixed and receive floating', 'Pay floating and receive fixed', 'Pay fixed and receive the principal', 'Pay floating and receive the principal'],
 'The floating rate received from the swap pays the interest on the loan. What remains is the fixed payment.'],
['txn', 'In an interest rate swap, the "notional" is:',
 ['The principal on which interest is calculated, but which is not exchanged', 'The principal which is exchanged on every settlement date', 'The premium paid by one party at the start of the contract', 'The difference between the fixed and the floating rate'],
 'Only the interest amounts are exchanged on each settlement date.'],
['txn', 'An investor buys a share in the spot market and at the same time sells it in the futures market at a higher price. This is:',
 ['Arbitrage', 'Speculation', 'Hedging', 'Pledging'],
 'Arbitrage earns from a price gap between two markets through simultaneous trades. The trades themselves help to close the gap.'],
['txn', 'What is the main motive of a hedger?',
 ['To avoid a loss on an existing position', 'To earn a high profit from price changes', 'To benefit from a price gap between markets', 'To obtain a loan against securities'],
 'A gain on one side is expected to offset the loss on the other, so a hedged position should end with no gain and no loss.'],
['txn', 'An investor pledges demat shares to take a loan. Where are the shares during the loan?',
 ['In the pledgor\'s demat account, but blocked', 'In the pledgee\'s demat account, free to sell', 'With the stock exchange, as a margin', 'With SEBI, until the loan is repaid'],
 'The pledgor is the borrower and the pledgee is the lender. The lender can sell only in case of default, after due notice.'],
['txn', 'Which statement about shares held in demat form is correct?',
 ['They do not have distinctive numbers or certificate numbers', 'They have a certificate number, but no folio number', 'They cannot be converted back into physical form', 'They can be distinguished from the shares of another investor'],
 'Demat shares are all alike. If converted back (rematerialised), they are allotted with distinctive numbers.'],
['txn', 'Converting electronic holdings into physical certificates is called:',
 ['Rematerialisation', 'Dematerialisation', 'Securitisation', 'Novation'],
 'Dematerialisation is the opposite: from physical to electronic.'],
],
cases: [
{ id: 'A', t: 'prim',
  text: '<p><b>Case study.</b> Sunrise Foods, an unlisted company, comes out with an IPO of Rs 1,000 crore through book building. Of this, Rs 600 crore is a fresh issue and Rs 400 crore is an offer for sale by its promoter. One anchor investor is allocated shares at Rs 200 per share. Follow the allocation rules given in the workbook.</p>',
  qs: [
  ['How much money will Sunrise Foods itself receive, ignoring issue expenses?', ['Rs 600 crore', 'Rs 1,000 crore', 'Rs 400 crore', 'Rs 500 crore'],
   'Only the fresh issue brings money to the company. The Rs 400 crore from the offer for sale goes to the promoter.'],
  ['What is the minimum amount of the issue to be allocated to retail investors?', ['Rs 350 crore', 'Rs 500 crore', 'Rs 150 crore', 'Rs 210 crore'],
   'At least 35% of Rs 1,000 crore = Rs 350 crore. Taking 35% of only the fresh issue gives the wrong answer of Rs 210 crore.'],
  ['What is the maximum amount that can go to anchor investors?', ['Rs 300 crore', 'Rs 600 crore', 'Rs 500 crore', 'Rs 180 crore'],
   'The QIB portion is at most 50% = Rs 500 crore. Anchors can get up to 60% of it = Rs 300 crore.'],
  ['The final issue price is Rs 190. What is the final cost per share for the anchor investor?', ['Rs 200', 'Rs 190', 'Rs 210', 'Rs 195'],
   'The final price is lower than the anchor price, and the excess of Rs 10 is not refunded.']]},
{ id: 'B', t: 'txn',
  text: '<p><b>Case study.</b> Meera holds 1,000 shares of a company, now trading at Rs 500. She fears a fall in the next three months, but does not want to sell. She buys exchange-traded put options on 1,000 shares with a strike price of Rs 500, paying a premium of Rs 15 per share.</p>',
  qs: [
  ['What is Meera doing?', ['Hedging', 'Arbitrage', 'Speculating', 'Pledging'],
   'She is protecting shares that she already holds. She is not trying to earn from the fall.'],
  ['The share price falls to Rs 440 on the settlement date. Compared with today, what is her overall result?', ['Loss of Rs 15,000', 'Loss of Rs 60,000', 'Loss of Rs 75,000', 'Gain of Rs 45,000'],
   'Loss on shares = 60 × 1,000 = Rs 60,000. Gain on puts = 60 × 1,000 = Rs 60,000. Only the premium of Rs 15,000 is lost.'],
  ['Instead, the share price rises to Rs 560. What is her overall result?', ['Gain of Rs 45,000', 'Gain of Rs 60,000', 'Loss of Rs 15,000', 'Gain of Rs 75,000'],
   'She gains Rs 60,000 on the shares and lets the put expire, losing the premium of Rs 15,000.'],
  ['Why does she face very little risk of the option seller failing to pay?', ['The clearing corporation guarantees the settlement', 'The option seller is always a bank', 'The depository holds the premium until settlement', 'The company which issued the shares pays the loss'],
   'On an exchange, the clearing corporation is the counterparty to both sides. In an OTC option, she would carry this risk herself.']]},
{ id: 'C', t: 'cross',
  text: '<p><b>Case study.</b> Kaveri Infra, an Indian company, is comparing three ways to borrow from investors abroad.<br><b>Plan 1:</b> US dollar bonds sold in the US. <b>Plan 2:</b> Japanese yen bonds sold in Germany. <b>Plan 3:</b> Indian rupee bonds sold in London.</p>',
  qs: [
  ['What type of bond is Plan 1?', ['Foreign bond', 'Euro bond', 'Domestic bond', 'Masala bond'],
   'It is sold outside India in the local currency of the place of sale, so it is a foreign bond.'],
  ['What is the bond in Plan 2 called?', ['Euro Yen bond', 'Foreign bond', 'Masala bond', 'German domestic bond'],
   'The yen is not the local currency of Germany, so this is a Euro bond. With the currency added, it is a Euro Yen bond.'],
  ['In which plan do the investors, and not Kaveri Infra, carry the currency risk?', ['Plan 3 only', 'Plan 1 only', 'Plans 1 and 2', 'All three plans'],
   'Plan 3 is a Masala bond. Kaveri pays in rupees, so the investors suffer if the rupee falls.'],
  ['Kaveri chooses Plan 1 and raises USD 50 million at Rs 80 per dollar. At maturity the rate is Rs 88. How much extra does it pay on the principal, in rupees?', ['Rs 40 crore', 'Rs 4 crore', 'Rs 400 crore', 'Rs 440 crore'],
   'Extra cost = Rs 8 × 5 crore dollars = Rs 40 crore (50 million is 5 crore). The total principal to repay is Rs 440 crore against Rs 400 crore received.']]},
],
gens: [
{ t: 'txn', f() { // call buyer
  const k = rnd(220, 480) * 50, p = rnd(80, 300, 10), s = k + rnd(-10, 14) * 50, v = Math.max(0, s - k), n = v - p;
  return { q: `An investor buys a call option on an index with a strike price of ${k.toLocaleString('en-IN')} for a premium of ${rs(p)}. On the settlement date, the index is at ${s.toLocaleString('en-IN')}. What is the buyer's net result per unit?`,
    o: s > k ? [sg(n), sg(v), sg(-n), sg(v + p)] : [sg(-p), sg(s - k - p), sg(p), s == k ? sg(0) : sg(k - s)],
    ex: s > k ? `The option is in the money by ${s.toLocaleString('en-IN')} − ${k.toLocaleString('en-IN')} = ${v}. After the premium of ${p}: ${v} − ${p} = ${sg(n).toLowerCase().replace('rs', 'Rs')}.` : `The index is not above the strike price, so the buyer does not exercise the option and loses only the premium of ${rs(p)}.` } } },
{ t: 'txn', f() { // put buyer
  const k = rnd(220, 480) * 50, p = rnd(80, 300, 10), s = k - rnd(4, 16) * 50, v = k - s, n = v - p;
  return { q: `An investor buys a put option on an index with a strike price of ${k.toLocaleString('en-IN')} for a premium of ${rs(p)}. On the settlement date, the index is at ${s.toLocaleString('en-IN')}. What is the buyer's net result per unit?`,
    o: [sg(n), sg(v), sg(-p), sg(v + p)],
    ex: `A put gains when the market is below the strike price: ${k.toLocaleString('en-IN')} − ${s.toLocaleString('en-IN')} = ${v}. After the premium of ${p}, the net result is: ${sg(n)}.` } } },
{ t: 'txn', f() { // call seller
  const k = rnd(220, 480) * 50, p = rnd(80, 300, 10), s = k + rnd(2, 14) * 50, v = s - k, n = p - v;
  return { q: `A trader sells (writes) a call option with a strike price of ${k.toLocaleString('en-IN')} and receives a premium of ${rs(p)}. On the settlement date, the index is at ${s.toLocaleString('en-IN')}. What is the seller's net result per unit?`,
    o: [sg(n), sg(p), sg(-v), sg(-v - p)],
    ex: `The buyer will exercise the option, which costs the seller ${s.toLocaleString('en-IN')} − ${k.toLocaleString('en-IN')} = ${v}. The premium received reduces this: ${p} − ${v}. Net result: ${sg(n)}.` } } },
{ t: 'prim', f() { // anchor maximum
  const x = rnd(400, 3000, 100);
  return { q: `A company makes a book-built public issue of ${rs(x)} crore and allocates the maximum 50% to Qualified Institutional Buyers. What is the most that can be allocated to anchor investors?`,
    o: [`Rs ${(x * .3).toLocaleString('en-IN')} crore`, `Rs ${(x * .6).toLocaleString('en-IN')} crore`, `Rs ${(x * .5).toLocaleString('en-IN')} crore`, `Rs ${(x * .2).toLocaleString('en-IN')} crore`],
    ex: `QIB portion = 50% of ${x.toLocaleString('en-IN')} = Rs ${(x * .5).toLocaleString('en-IN')} crore. Anchors can get up to 60% of that = Rs ${(x * .3).toLocaleString('en-IN')} crore. The 60% applies to the QIB portion, not to the whole issue.` } } },
{ t: 'prim', f() { // anchor final price
  const a = rnd(100, 600, 10), d = rnd(5, 40, 5), up = Math.random() < .5, f = up ? a + d : a - d;
  return { q: `An anchor investor was allocated shares at ${rs(a)} per share. The final price discovered through book building is ${rs(f)}. What is the final cost per share for the anchor investor?`,
    o: [rs(Math.max(a, f)), rs(Math.min(a, f)), rs((a + f) / 2), rs(Math.max(a, f) + d)],
    ex: up ? `The final price is higher, so the anchor pays the extra ${rs(d)} and the cost becomes ${rs(f)}.` : `The final price is lower, but the excess of ${rs(d)} is not refunded. The cost stays at ${rs(a)}.` } } },
{ t: 'debt', f() { // partly convertible
  const pr = [40, 50, 80, 100][rnd(0, 3)], c = [40, 60, 80, 20][rnd(0, 3)], n = rnd(10, 100, 10), one = 1000 * c / 100 / pr;
  return { q: `An investor holds ${n} debentures with a face value of Rs 1,000 each. ${c}% of the face value is convertible into equity shares at ${rs(pr)} per share. How many shares will the investor get on conversion?`,
    o: [(n * one).toLocaleString('en-IN'), (n * 1000 / pr).toLocaleString('en-IN'), (n * 10 * (100 - c) / pr).toLocaleString('en-IN'), (n * one * 2).toLocaleString('en-IN')],
    ex: `Convertible part of each debenture = ${c}% of 1,000 = ${rs(10 * c)}. Shares per debenture = ${10 * c} ÷ ${pr} = ${+one.toFixed(2)}. For ${n} debentures: ${(n * one).toLocaleString('en-IN')} shares. The other ${100 - c}% stays as a debenture.` } } },
{ t: 'prim', f() { // bonus
  const [a, b] = [[1, 2], [1, 4], [2, 5], [3, 4], [2, 3], [3, 5]][rnd(0, 5)], h = b * rnd(40, 300, 10);
  return { q: `A company announces a bonus issue of ${a} new share${a > 1 ? 's' : ''} for every ${b} shares held. How many shares in total will an investor have after the bonus, if they hold ${h.toLocaleString('en-IN')} shares now?`,
    o: [h + h * a / b, h * a / b, h * (b - a) / b + h, h * (a + b)].map(x => Math.round(x).toLocaleString('en-IN')),
    ex: `Bonus shares = ${h.toLocaleString('en-IN')} × ${a}/${b} = ${(h * a / b).toLocaleString('en-IN')}. Total = ${(h + h * a / b).toLocaleString('en-IN')}. The investor pays nothing for them.` } } },
{ t: 'prim', f() { // rights
  const [a, b] = [[1, 2], [1, 4], [2, 5], [1, 5], [3, 10]][rnd(0, 4)], h = b * rnd(20, 100, 10), p = rnd(40, 300, 10), m = p + rnd(20, 90, 10), e = h * a / b;
  return { q: `A company offers rights shares in the ratio of ${a} new share${a > 1 ? 's' : ''} for every ${b} held, at ${rs(p)} per share. The market price is ${rs(m)}. An investor holding ${h.toLocaleString('en-IN')} shares wants to use the right in full. How much must the investor pay?`,
    o: [rs(e * p), rs(e * m), rs(h * p), rs(e * (m - p))],
    ex: `Rights shares = ${h.toLocaleString('en-IN')} × ${a}/${b} = ${e.toLocaleString('en-IN')}. Payment = ${e.toLocaleString('en-IN')} × ${rs(p)} = ${rs(e * p)}. The rights price is used, not the market price.` } } },
{ t: 'cross', f() { // foreign currency bond
  const m = rnd(10, 90, 10), a = rnd(78, 86), b = a + rnd(3, 9);
  return { q: `An Indian company raises USD ${m} million through dollar bonds when one dollar is worth ${rs(a)}. At maturity, one dollar is worth ${rs(b)}. How many extra rupees does it need to repay the principal, compared with the amount raised?`,
    o: [(b - a) * m / 10, b * m / 10, (b - a) * m, a * m / 10].map(x => `Rs ${(+x.toFixed(1)).toLocaleString('en-IN')} crore`),
    ex: `${m} million is ${m / 10} crore. Extra rupees = (${b} − ${a}) × ${m / 10} crore = Rs ${+((b - a) * m / 10).toFixed(1)} crore. The rupee has fallen, and the issuer carries the currency risk.` } } },
{ t: 'cross', f() { // masala bond investor
  const a = rnd(76, 84), b = a + rnd(3, 10), u = rnd(20, 90, 10), r = u * a, g = r / b;
  return { q: `A foreign investor puts USD ${u} lakh into a Masala bond when one dollar is worth ${rs(a)}. At maturity, one dollar is worth ${rs(b)}. How much does the investor get back as principal, in dollars?`,
    o: [g, u * b / a, u, u - (b - a)].map(x => `USD ${(+x.toFixed(2)).toLocaleString('en-IN')} lakh`),
    ex: `The bond is in rupees: ${u} × ${a} = Rs ${r.toLocaleString('en-IN')} lakh. At maturity this buys ${r.toLocaleString('en-IN')} ÷ ${b} = USD ${+g.toFixed(2)} lakh. The investor carries the currency risk.` } } },
{ t: 'sec', f() { // MTM
  const n = rnd(50, 500, 50), p = rnd(200, 900, 10), d = rnd(4, 30);
  return { q: `An investor buys ${n} shares at ${rs(p)} each. At the end of the day, before settlement, the price closes at ${rs(p - d)}. What is the Mark to Market (MTM) margin, which is the notional loss so far?`,
    o: [rs(n * d), rs(n * (p - d)), rs(d), rs(n * p)],
    ex: `Notional loss = ${n} × (${p} − ${p - d}) = ${n} × ${d} = ${rs(n * d)}.` } } },
{ t: 'who', f() { // EPF
  const b = rnd(18, 60) * 1000;
  return { q: `An employee has a basic salary of ${rs(b)} per month, and contributions are made on the full basic salary. What is the total monthly contribution to the EPF by the employer and the employee together?`,
    o: [rs(b * .24), rs(b * .12), rs(b * .06), rs(b * .36)],
    ex: `Each contributes 12% of basic salary = ${rs(b * .12)}. Together it is 24% = ${rs(b * .24)}.` } } },
],
widgets() {
  const on = (ids, f) => ids.forEach(i => $(i).addEventListener('input', f));
  const box = (x, y, w, h, t, t2, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${css(fill || 'wash')}"/><text class="b" x="${x + w / 2}" y="${y + (t2 ? h / 2 - 3 : h / 2 + 5)}" text-anchor="middle">${t}</text>${t2 ? `<text x="${x + w / 2}" y="${y + h / 2 + 14}" text-anchor="middle">${t2}</text>` : ''}`;
  const arr = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (s) => `${x2 - 8 * Math.cos(a - s)} ${y2 - 8 * Math.sin(a - s)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(.45)}L${x2} ${y2}L${p(-.45)}" fill="none" stroke="${css('accent')}" stroke-width="2"/>` };
  // 1. flow of funds
  plot('#w1', 190, w => {
    const b = Math.min(150, (w - 60) / 3), m = (w - b) / 2, r = w - b;
    return box(0, 112, b, 54, 'Savers', 'spare money') + box(m, 112, b, 54, 'Markets', 'direct finance') + box(r, 112, b, 54, 'Users', 'need money') + box(m - 14, 10, b + 28, 54, 'Intermediaries', 'indirect finance')
      + arr(b + 4, 139, m - 5, 139) + arr(m + b + 4, 139, r - 5, 139) + arr(b * .6, 106, m - 20, 42) + arr(m + b + 19, 42, r + b * .4, 105) + arr(w / 2, 68, w / 2, 107) })();
  // 2. ELD split (illustrative)
  plot('#w2', 138, w => {
    const k = w / 100, s = 80 * k;
    return `<text class="b" x="0" y="16">On day one</text><rect x="0" y="26" width="${s - 2}" height="26" fill="${css('accent')}" opacity=".3"/><rect x="${s}" y="26" width="${w - s}" height="26" fill="${css('warm')}" opacity=".35"/><text class="b" x="8" y="44">Bonds Rs 80</text><text class="b" x="${s + (w - s) / 2}" y="44" text-anchor="middle">${w > 520 ? 'Options Rs 20' : 'Rs 20'}</text>${w > 520 ? '' : `<text x="${w}" y="16" text-anchor="end">Options</text>`}
    <text class="b" x="0" y="84">At maturity</text><rect x="0" y="94" width="${w}" height="26" fill="${css('accent')}" opacity=".3"/><text class="b" x="8" y="112">Bonds are now worth Rs 100</text>${w > 520 ? `<text x="${w - 8}" y="112" text-anchor="end">plus any gain on the options</text>` : ''}` })();
  // 3. IPO allocation
  plot('#w3', 122, w => {
    const k = w / 100, q = 50 * k, a = 30 * k, r = 85 * k, wide = w > 520;
    return `<rect x="0" y="26" width="${a}" height="34" fill="${css('accent')}" opacity=".55"/><rect x="${a}" y="26" width="${q - a - 2}" height="34" fill="${css('accent')}" opacity=".25"/><rect x="${q}" y="26" width="${r - q - 2}" height="34" fill="${css('warm')}" opacity=".4"/><rect x="${r}" y="26" width="${w - r}" height="34" fill="${css('soft')}" opacity=".3"/>
    <text class="b" x="0" y="16">${wide ? 'Institutions (QIB)' : 'QIB'}: at most 50%</text><text class="b" x="${q}" y="16">Retail: ${wide ? 'at least ' : 'min '}35%</text><text class="b" x="${w}" y="80" text-anchor="end">Others: balance, 15%</text>
    <path d="M1 66v7h${a - 2}v-7" fill="none" stroke="${css('soft')}"/><text x="0" y="92">Anchor investors: up to 60%</text><text x="0" y="109">of the QIB part (30% of the issue)</text>` })();
  // 4. novation
  plot('#w4', 150, w => {
    const b = Math.min(120, (w - 70) / 3.2), c = b * 1.2, m = (w - c) / 2, r = w - b;
    return `<text x="0" y="13">Over the counter</text>` + box(0, 22, b, 38, 'Buyer') + box(r, 22, b, 38, 'Seller') + arr(w / 2, 41, r - 5, 41) + arr(w / 2, 41, b + 5, 41)
      + `<text x="0" y="91">On an exchange</text>` + box(0, 100, b, 44, 'Buyer') + `<rect x="${m}" y="100" width="${c}" height="44" fill="none" stroke="${css('accent')}" stroke-width="2"/><text class="b" x="${w / 2}" y="119" text-anchor="middle">Clearing</text><text class="b" x="${w / 2}" y="135" text-anchor="middle">corporation</text>` + box(r, 100, b, 44, 'Seller')
      + arr(m - 20, 122, b + 4, 122) + arr(m - 20, 122, m - 5, 122) + arr(m + c + 20, 122, m + c + 5, 122) + arr(m + c + 20, 122, r - 4, 122) })();
  // 5. option payoff, the workbook's Nifty example
  const K = 11000, P = 100, buy = x => Math.max(0, x - K) - P;
  const w5 = plot('#w5', 236, (w, h) => {
    const l = 46, rr = 12, t = 12, b = 40, x = v => l + (v - 10700) / 700 * (w - l - rr), y = v => t + (340 - v) / 680 * (h - t - b), s = +$('#r5').value, v = buy(s);
    const line = (f, c) => `<path d="M${x(10700)} ${y(f(10700))}L${x(K)} ${y(f(K))}L${x(11400)} ${y(f(11400))}" fill="none" stroke="${css(c)}" stroke-width="2"/><circle cx="${x(s)}" cy="${y(f(s))}" r="5.5" fill="${css(c)}" stroke="${css('surface')}" stroke-width="2"/>`;
    return [-300, -100, 100, 300].map(g => `<line x1="${l}" x2="${w - rr}" y1="${y(g)}" y2="${y(g)}" stroke="${css('line')}"/><text x="${l - 8}" y="${y(g) + 4}" text-anchor="end">${g > 0 ? '+' : '−'}${Math.abs(g)}</text>`).join('')
      + `<line x1="${l}" x2="${w - rr}" y1="${y(0)}" y2="${y(0)}" stroke="${css('soft')}"/><text x="${l - 8}" y="${y(0) + 4}" text-anchor="end">0</text><line x1="${x(s)}" x2="${x(s)}" y1="${t}" y2="${h - b}" stroke="${css('soft')}" stroke-dasharray="3 3"/>`
      + [10800, 11000, 11200, 11400].map(g => `<text x="${x(g)}" y="${h - 20}" text-anchor="${g == 11400 ? 'end' : 'middle'}">${g.toLocaleString('en-IN')}</text>`).join('') + `<text x="${(l + w) / 2}" y="${h - 3}" text-anchor="middle">Nifty on the settlement date</text>`
      + line(buy, 'accent') + line(v => -buy(v), 'warm') + `<text class="b" x="${x(10710)}" y="${y(-100) + 18}">Arvind (buyer)</text><text class="b" x="${x(10710)}" y="${y(100) - 8}">Salim (seller)</text>` });
  const u5 = () => { const s = +$('#r5').value, v = buy(s), N = s.toLocaleString('en-IN'); $('#o5').textContent = N;
    $('#s5').textContent = s <= K ? `At ${N}, Arvind does not exercise. He loses the premium of Rs 100, and Salim keeps it.` : `At ${N}, Arvind exercises and gains ${(s - K)} − 100 = ${v < 0 ? '−' : ''}Rs ${Math.abs(v)}. Salim's result is the opposite: ${v > 0 ? '−' : ''}Rs ${Math.abs(v)}.`; w5() };
  on(['#r5'], u5); u5();
  // 6. name the bond
  const home = { India: 'INR', 'the US': 'USD', Germany: 'EUR', Japan: 'JPY' }, nm = { INR: 'rupee', USD: 'US dollar', EUR: 'euro', JPY: 'Japanese yen' };
  const ub = () => { const m = $('#bm').value, c = $('#bc').value, loc = home[m] == c; $('#bs').innerHTML = m == 'India' ? (c == 'INR' ? '<b>Domestic bond.</b> Sold at home, in the home currency.' : 'The workbook does not name this case. Its external bonds are sold outside the home country.')
    : loc ? `<b>Foreign bond.</b> The ${nm[c]} is the local currency of ${m}. The Indian company carries the currency risk.`
    : c == 'INR' ? `<b>Euro bond, called a Masala bond.</b> The rupee is not the local currency of ${m}. The foreign investor carries the currency risk.`
    : `<b>Euro bond.</b> The ${nm[c]} is not the local currency of ${m}. The Indian company carries the currency risk.` };
  on(['#bm', '#bc'], ub); ub();
}
};
