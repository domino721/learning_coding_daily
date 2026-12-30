var e={"sql-where-01@v2":{title:`Complete the order query`,prompt:`Enter the SQL keyword that makes the query return only orders for 2,000 won.`,hints:[`What does the condition test about each order?`,`Look for the clause that filters individual rows after FROM and before ORDER BY.`],explanation:`WHERE tests the amount on each row. HAVING filters groups after aggregation.`},"sql-count-01@v3":{title:`Counting orders`,prompt:`Enter the two values the query returns as a tuple.`,hints:[`Compare the arguments to the two COUNT calls.`,`For the row with a missing amount, ask whether the row and its amount each contribute to their respective counts.`],explanation:`COUNT(*) counts all three rows. COUNT(amount) skips the NULL amount, so the result is (3, 2).`},"sql-having-01@v2":{title:`Complete the team report`,prompt:`Enter the SQL keyword that makes the query return only teams whose total exceeds 5000.`,hints:[`Does the condition refer to one sale or to all sales for a team?`,`Look for a clause that tests the result of SUM after GROUP BY.`],explanation:`HAVING tests each team's total after grouping. WHERE would filter individual sales before the totals were calculated.`},"sql-join-01@v2":{title:`Rows in a customer report`,prompt:`What value does this query return?`,hints:[`List the orders that match each customer.`,`Check how many rows a LEFT JOIN produces for a customer with several matches and for one with none.`],explanation:`Customer 1 matches two orders and contributes two rows. The LEFT JOIN keeps one row for customer 2 as well, so COUNT(*) returns 3.`},"sql-null-01@v2":{title:`Investigating missing orders`,prompt:`Which list of IDs does the query return?`,hints:[`Compare the meanings of 0 and NULL in the refunded column.`,`Evaluate the condition for each row as true, false, or unknown. Which outcomes pass WHERE?`],explanation:`Only ID 1 passes. For ID 3, NULL <> 1 is unknown, and WHERE keeps only true results. To include missing values, add OR refunded IS NULL.`,choice_feedback:{"[1, 3]":`Did you treat NULL like 0 when comparing it with 1?`,"[2]":`What comparison does <> make between the two values?`,"[3]":`Does <> 1 specifically test for missing values?`}},"sql-where-02@v2":{title:`Checking an exclusion list`,prompt:`Which list of IDs does the query return?`,hints:[`Look at both entries in the exclusion list.`,`Try writing each NOT IN test as two <> comparisons joined by AND. How does the comparison with NULL affect the result?`],explanation:`For ID 2, NOT IN is false. For IDs 1 and 3, the comparison with NULL makes the result unknown. No row passes WHERE, so the result is [].`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id);
-- INSERT INTO orders VALUES(1),(2),(3);
SELECT id FROM orders WHERE id NOT IN (2, NULL) ORDER BY id;`,choice_feedback:{"[1, 3]":`Did you skip the NULL entry when checking the exclusion list?`,"[2]":`Are you selecting IDs inside the list or outside it?`,"[1, 2, 3]":`Would a NULL in the list cause SQLite to ignore the entire filter?`}},"sql-having-02@v2":{title:`Customers by team`,prompt:`Enter the list of team names the query returns.`,hints:[`Count the sales and the different customers for each team separately.`,`Check what DISTINCT does when the same customer appears twice in one group.`],explanation:`Both sales for A belong to one customer. B has two different customers, so only B meets the threshold. The result is ['B'].`,code:`-- Input data (SQLite)
-- CREATE TABLE sales(team, customer);
-- INSERT INTO sales VALUES('A',1),('A',1),('B',2),('B',3);
SELECT team FROM sales GROUP BY team HAVING COUNT(DISTINCT customer) >= 2 ORDER BY team;`},"sql-count-02@v2":{title:`Counting completed orders`,prompt:`What value does this query return?`,hints:[`Write down the result of CASE for each order.`,`Match each status to the THEN or ELSE branch before adding the results.`],explanation:`The two 'done' rows contribute 1 each, and the 'open' row contributes 0. The sum is 2.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(status);
-- INSERT INTO orders VALUES('done'),('open'),('done');
SELECT SUM(CASE WHEN status='done' THEN 1 ELSE 0 END) FROM orders;`},"sql-join-02@v2":{title:`Customers without orders`,prompt:`Enter the list of customer IDs the query returns.`,hints:[`Match the orders to the customers before applying the filter.`,`What appears in o.id for a customer with no matching order?`],explanation:`Customer 2 has no matching order, so the LEFT JOIN gives that row a NULL o.id. Only that row passes the filter, giving [2].`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id);
-- INSERT INTO customers VALUES(1),(2);
-- CREATE TABLE orders(id,customer_id);
-- INSERT INTO orders VALUES(10,1),(11,1);
SELECT c.id FROM customers c LEFT JOIN orders o ON c.id=o.customer_id WHERE o.id IS NULL ORDER BY c.id;`},"sql-join-03@v2":{title:`Two counts for one customer`,prompt:`Give both counts and explain why they differ.`,hints:[`Check whether the selected customer appears in the join result.`,`Compare what the asterisk counts with what the order ID column contributes.`],explanation:`The LEFT JOIN keeps one row for customer 2. Its o.id is NULL, so COUNT(*) counts the row and COUNT(o.id) skips the missing ID. The result is (1, 0).`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id);
-- INSERT INTO customers VALUES(1),(2);
-- CREATE TABLE orders(id,customer_id);
-- INSERT INTO orders VALUES(10,1);
SELECT COUNT(*), COUNT(o.id) FROM customers c LEFT JOIN orders o ON c.id=o.customer_id WHERE c.id=2;`},"sql-null-02@v2":{title:`Missing refund amounts`,prompt:`What value does this query return?`,hints:[`Apply COALESCE to each refund before adding anything.`,`For each row, look for the first non-NULL argument to COALESCE.`],explanation:`COALESCE replaces the missing refund with 0. SUM adds the three amounts, giving 2 + 0 + 3 = 5.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(refund);
-- INSERT INTO orders VALUES(2),(NULL),(3);
SELECT SUM(COALESCE(refund, 0)) FROM orders;`},"sql-exists-20261017@v1":{title:`Selecting customers`,prompt:`Enter the returned IDs as a list in query order. The comments show all the input data.`,hints:[`Pick one customer at a time and look for refunds that meet the inner condition.`,`For EXISTS, check whether any row makes the comparison true. Consider how NULL behaves in an equality test.`],explanation:`Customer 1 has a matching refund, so NOT EXISTS excludes that customer. No refund matches customer 2 or 3, giving [2, 3]. NULL = c.id is never true here. Unlike a NULL in a NOT IN list, the missing refund ID does not rule out every customer.`},"sql-fanout-20261017@v1":{title:`Checking the report totals`,prompt:`Which tuple represents the single row this query returns? The comments show all the input data.`,hints:[`List the combinations of line items and payments for the order.`,`For each item, trace the matching payment rows. Count how often each amount occurs before summing.`],explanation:`Two items pair with two payments to produce four rows. The order amount of 10 occurs four times. The payments of 4 and 6 occur once per item, giving (40, 20). To preserve the original totals of (10, 10), aggregate each detail table by order before joining.`,choice_feedback:{"(10, 10)":`Did you sum each source table before considering the joins?`,"(20, 10)":`Did you repeat the order amount for each item but count each payment only once?`,"(40, 40)":`Does each joined row contain the full payment total or a single payment?`}},"sql-empty-sum-20261018@v2":{title:`Aggregates on an empty table`,prompt:`Which row does the query return? The comments show the full input. The orders table is empty, and NULL denotes a missing value.`,hints:[`Identify which function in each expression works on individual rows.`,`With no input rows, which calls can still act on the result of SUM?`],explanation:`There are no rows on which to run the inner COALESCE, so the first SUM returns NULL. In the second expression, the outer COALESCE replaces the result of SUM with 0, giving (NULL, 0). An empty table differs from one containing rows with missing refunds.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(refund INTEGER);
SELECT SUM(COALESCE(refund, 0)), COALESCE(SUM(refund), 0)
FROM orders;`,choice_feedback:{"(0, 0)":`With no rows, when would the COALESCE inside SUM get a chance to run?`,"(NULL, NULL)":`Does the outer COALESCE need an input row or just the result of SUM?`,"(0, NULL)":`Check which expression applies COALESCE before aggregation and which applies it afterward.`}},"sql-null-count-20261018@v1":{title:`Orders with missing refunds`,prompt:`Which row does the query return? The comments show the full input, and NULL denotes a missing value.`,hints:[`Distinguish an absent row from a missing value within a row.`,`Trace the two counts separately. Then work out what each existing row contributes to SUM.`],explanation:`COUNT(*) counts two rows. COUNT(refund) finds no non-NULL values. COALESCE supplies a zero for each row, so their sum is 0. The result is (2, 0, 0). On an empty table, this SUM would return NULL.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(refund INTEGER);
-- INSERT INTO orders VALUES(NULL),(NULL);
SELECT COUNT(*), COUNT(refund), SUM(COALESCE(refund, 0))
FROM orders;`,choice_feedback:{"(0, 0, NULL)":`Does a row disappear just because its refund is NULL?`,"(2, 2, 0)":`Does COUNT(refund) count a row with a missing refund?`,"(2, 0, NULL)":`Which values reach SUM after COALESCE runs on each row?`}},"sql-refund-average-20261018@v1":{title:`Comparing refund averages`,prompt:`Which row does the query return? The comments show the full input, and NULL denotes a missing value.`,hints:[`Do both averages use the same number of values?`,`Write down the inputs to each AVG. Check whether the middle row contributes to the denominator in each case.`],explanation:`AVG(refund) skips NULL, giving (2 + 4) / 2 = 3.0. COALESCE replaces NULL with 0 before the second average, giving (2 + 0 + 4) / 3 = 2.0. The sums are equal, but the denominators differ.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(refund INTEGER);
-- INSERT INTO orders VALUES(2),(NULL),(4);
SELECT AVG(refund), AVG(COALESCE(refund, 0))
FROM orders;`,choice_feedback:{"(2.0, 2.0)":`Did you count the missing refund as zero in the first average?`,"(3.0, 3.0)":`Once COALESCE has run, what value does AVG see for the middle row?`,"(NULL, 2.0)":`Does a single NULL make the whole average NULL?`}},"sql-distinct-sum-20261018@v1":{title:`Comparing refund totals`,prompt:`Which row does the query return? The comments show the full input, and NULL denotes a missing value.`,hints:[`Find the refund amount that appears twice.`,`Look inside the parentheses. Which values does DISTINCT compare?`],explanation:`Both sums skip NULL. The first adds 2 + 2 + 3 = 7. The second uses each distinct refund amount once, giving 2 + 3 = 5. Two different orders can have the same refund amount.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(refund INTEGER);
-- INSERT INTO orders VALUES(2),(2),(NULL),(3);
SELECT SUM(refund), SUM(DISTINCT refund)
FROM orders;`,choice_feedback:{"(7, 7)":`What happens to repeated amounts when DISTINCT is inside SUM?`,"(5, 5)":`Does SUM remove duplicates by default?`,"(NULL, 5)":`Is DISTINCT what determines how SUM treats a missing value?`}},"sql-qualified-join-20261018@v1":{title:`Checking a customer count`,prompt:`Which value does the query return? The comments show the full input, and NULL denotes a missing value.`,hints:[`Identify the conditions an order must meet to join to a customer.`,`Compare a customer with only an open order to one with no orders. What does o.id look like for each?`],explanation:`Only customer 1 has a 'done' order. Customer 2's open order fails the ON condition, and customer 3 has no orders. The LEFT JOIN supplies a NULL o.id for both customers 2 and 3, so WHERE keeps two rows.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id INTEGER);
-- INSERT INTO customers VALUES(1),(2),(3);
-- CREATE TABLE orders(id INTEGER, customer_id INTEGER, status TEXT);
-- INSERT INTO orders VALUES(10,1,'done'),(11,2,'open');
SELECT COUNT(*)
FROM customers AS c
LEFT JOIN orders AS o
    ON c.id = o.customer_id AND o.status = 'done'
WHERE o.id IS NULL;`,choice_feedback:{1:`Can an existing order fail to match the ON condition?`,3:`Did you apply WHERE after preserving the customer rows?`,0:`Does IS NULL behave like an equality comparison with NULL?`}},"sql-union-rows-20261020@v1":{title:`Counting combined rows`,prompt:`Enter the single row returned by this SQLite query as a tuple. The comments show all the input data.`,hints:[`Track how many copies of ID 1 appear in each intermediate result.`,`Compare UNION with UNION ALL. Check for duplicates both within a table and across the two tables.`],explanation:`UNION removes duplicates across the entire result, including repeats within a single input. It leaves IDs 1 and 2. UNION ALL keeps both rows from each table, so the counts are (2, 4).`,code:`-- Input data (SQLite)
-- CREATE TABLE a(id INTEGER);
-- INSERT INTO a VALUES(1),(1);
-- CREATE TABLE b(id INTEGER);
-- INSERT INTO b VALUES(1),(2);
WITH distinct_ids AS (
    SELECT id FROM a UNION SELECT id FROM b
), all_ids AS (
    SELECT id FROM a UNION ALL SELECT id FROM b
)
SELECT (SELECT COUNT(*) FROM distinct_ids),
       (SELECT COUNT(*) FROM all_ids);`},"sql-division-rate-20261020@v1":{title:`Comparing completion rates`,prompt:`Which row does this SQLite query return? The comments show all the input data.`,hints:[`Check the numeric type of each operand at the point of division.`,`Trace the multiplication and division from left to right. When does a real number enter the calculation?`],explanation:`SUM(done) is 1 and COUNT(*) is 3. Both are integers, so SQLite truncates 1 / 3 to 0. In the second expression, multiplying by 1.0 before dividing preserves the fraction. ROUND gives 0.33. Multiplying after integer division would be too late to recover the fraction.`,code:`-- Input data (SQLite)
-- CREATE TABLE events(done INTEGER);
-- INSERT INTO events VALUES(1),(0),(0);
SELECT SUM(done) / COUNT(*),
       ROUND(1.0 * SUM(done) / COUNT(*), 2)
FROM events;`,choice_feedback:{"(0.33, 0.33)":`Does division always preserve the fractional part in SQLite?`,"(0, 0.0)":`Which operation happens first in 1.0 * SUM(done) / COUNT(*)?`,"(1, 0.33)":`Does integer division round a positive fraction up?`}},"sql-like-width-20261021@v1":{title:`Checking a name search`,prompt:`Enter the IDs returned by this SQLite query as a list in ascending order. The comments show all the input data.`,hints:[`Check the first character and the length required by each wildcard.`,`Start with the name 'A'. Can each of the two wildcards match an empty string?`],explanation:`In LIKE, _ matches exactly one character and % matches zero or more. Both 'AB' and 'A_B' have at least one character after the initial A. 'A' is too short, 'B_A' starts with B, and NULL does not pass the test. The result is [2, 3]. To match a literal underscore, escape it.`,code:`-- Input data (SQLite)
-- CREATE TABLE users(id INTEGER, name TEXT);
-- INSERT INTO users VALUES(1,'A'),(2,'AB'),(3,'A_B'),(4,'B_A'),(5,NULL);
SELECT id FROM users
WHERE name LIKE 'A_%'
ORDER BY id;`},"sql-using-columns-20261021@v1":{title:`Columns in a joined report`,prompt:`Which tuple represents the single row this SQLite query returns? The comments show all the input data.`,hints:[`Identify the column shared by the two tables.`,`Expand the asterisk from left to right. How does USING affect the shared column from the right table?`],explanation:`USING (id) matches rows with equal IDs and includes the shared key only once in SELECT *. The columns are a.id, a.amount, then b.bonus, giving (1, 10, 7). With ON a.id = b.id, SELECT * would include both ID columns.`,code:`-- Input data (SQLite)
-- CREATE TABLE a(id INTEGER, amount INTEGER);
-- INSERT INTO a VALUES(1,10);
-- CREATE TABLE b(id INTEGER, bonus INTEGER);
-- INSERT INTO b VALUES(1,7);
SELECT * FROM a JOIN b USING (id);`,choice_feedback:{"(1, 10, 1, 7)":`Do USING and ON produce the same columns when you select *?`,"(1, 7, 10)":`Which table supplies the first columns in SELECT *?`,"(10, 7)":`Does USING remove every copy of the join key from the result?`}},"sql-nullsafe-is-20261022@v1":{title:`Comparing two columns`,prompt:`Enter the IDs returned by this SQLite query as a list in ascending order. The comments show all the input data.`,hints:[`Separate equal integers, two missing values, and just one missing value.`,`Try comparing each pair with IS and with =. Where does the distinction matter?`],explanation:`In SQLite, a IS b is true for equal non-NULL values and for two NULLs. IDs 1 and 2 pass, giving [1, 2]. IDs 3 and 4 each have just one NULL. Using a = b would keep only ID 1 because NULL = NULL is unknown.`,code:`-- Input data (SQLite)
-- CREATE TABLE pairs(id INTEGER, a INTEGER, b INTEGER);
-- INSERT INTO pairs VALUES(1,1,1),(2,NULL,NULL),(3,NULL,1),(4,1,NULL);
SELECT id FROM pairs WHERE a IS b ORDER BY id;`},"sql-self-pairs-20261022@v1":{title:`Pairing teammates`,prompt:`Which tuple represents the single row this SQLite query returns? The comments show all the input data.`,hints:[`For each team, list the possible rows for aliases a and b.`,`Check each pair against the direction of the inequality. Include self-pairs and reversed pairs in your check.`],explanation:`The aliases select rows independently from the same table. The team match yields (1, 1), (1, 2), (2, 1), (2, 2), and (3, 3). The strict test a.id < b.id removes self-pairs and reversed pairs, leaving (1, 2).`,code:`-- Input data (SQLite)
-- CREATE TABLE people(id INTEGER, team TEXT);
-- INSERT INTO people VALUES(1,'A'),(2,'A'),(3,'B');
SELECT a.id, b.id
FROM people AS a
JOIN people AS b ON a.team = b.team
WHERE a.id < b.id
ORDER BY a.id, b.id;`,choice_feedback:{"(2, 1)":`Which alias must have the smaller ID in a.id < b.id?`,"(1, 1)":`Can two equal IDs satisfy a strict inequality?`,"(1, 3)":`Do both IDs belong to the same team as required by ON?`}},"sql-running-window-20261023@v1":{title:`Reading the sales result`,prompt:`Using the full input shown, enter the SQLite result column as a Python list from top to bottom.`,hints:[`Does this SUM collapse the result into one row or calculate a value for each row?`,`Arrange the rows by id and mark the start and end of the window for each one.`],explanation:`In ID order, the amounts are 2, 5, and 3. The window runs from the first row through the current row, so SUM produces 2, then 2 + 5, then 2 + 5 + 3. The final ORDER BY displays these values in ID order as [2, 7, 10].`,code:`-- Input data (SQLite)
-- CREATE TABLE sales(id INTEGER, amount INTEGER);
-- INSERT INTO sales VALUES(3,3),(1,2),(2,5);
SELECT SUM(amount) OVER (
    ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
)
FROM sales ORDER BY id;`},"sql-offset-page-20261023@v1":{title:`A page of order IDs`,prompt:`Using the full input shown, enter the SQLite result column as a Python list from top to bottom.`,hints:[`Does OFFSET refer to an ID or a position in the sorted result?`,`Use both sort keys to establish the full order. Then mark where the requested page starts and how many rows it can hold.`],explanation:`Sorting by descending amount and breaking ties by ascending ID gives [2, 3, 1, 4]. OFFSET 1 skips the first row in that order. LIMIT 2 returns the next two, giving [3, 1]. The offset does not refer to ID 1 or to insertion order.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, amount INTEGER);
-- INSERT INTO orders VALUES(1,50),(2,90),(3,90),(4,10);
SELECT id FROM orders
ORDER BY amount DESC, id ASC
LIMIT 2 OFFSET 1;`},"sql-except-set-20261024@v2":{title:`Comparing two sets of IDs`,prompt:`Using the full input shown, enter the SQLite result column as a Python list from top to bottom.`,hints:[`Are you evaluating a condition on each row or comparing two sets of results?`,`Check how EXCEPT handles repeats on the left and a NULL that appears on both sides.`],explanation:`EXCEPT returns distinct values found only on the left. SQLite treats two NULLs as equal for this set operation, so both NULL and 2 are removed. The two copies of 1 become one, giving [1]. The three-valued logic of NOT IN with NULL does not apply here.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER);
-- INSERT INTO orders VALUES(1),(1),(2),(NULL);
-- CREATE TABLE blocked(id INTEGER);
-- INSERT INTO blocked VALUES(2),(NULL);
SELECT id FROM orders
EXCEPT
SELECT id FROM blocked
ORDER BY id;`},"sql-full-coverage-20261024@v1":{title:`Counting the joined rows`,prompt:`Run this example on its own. Which value does it return?`,hints:[`Find the matching keys, then check which tables have unmatched rows.`,`Count matched pairs, rows found only in a, and rows found only in b separately.`],explanation:`ID 2 forms one matched pair. A FULL OUTER JOIN also keeps ID 1 from a and ID 3 from b, filling missing columns with NULL. COUNT(*) counts all three rows. An inner join would give one row, a left join two, and a cross join four. SQLite supports FULL OUTER JOIN from version 3.39 onward.`,code:`-- Input data (SQLite)
-- CREATE TABLE a(id INTEGER);
-- INSERT INTO a VALUES(1),(2);
-- CREATE TABLE b(id INTEGER);
-- INSERT INTO b VALUES(2),(3);
SELECT COUNT(*) FROM a
FULL OUTER JOIN b ON a.id = b.id;`,choice_feedback:{1:`Does FULL OUTER JOIN keep only rows with matches on both sides?`,2:`Are you preserving unmatched rows only from the left table?`,4:`Did you pair every row from a with every row from b regardless of the ON condition?`}},"sql-distinct-nocase-20261025@v1":{title:`Counting user IDs with mixed case`,prompt:`Enter the single row returned by this SQLite query as a tuple. The full input includes user IDs with different capitalization.`,hints:[`Check the comparison rule for each DISTINCT expression and how COUNT handles NULL.`,`Compare 'Ann' and 'ann' under the column's default collation and under NOCASE.`],explanation:`The default comparison distinguishes 'Ann', 'ann', and 'Bo'. NOCASE treats 'Ann' and 'ann' as equal, giving (3, 2). Both counts skip NULL. SQLite's built-in NOCASE folds ASCII letters only and does not perform general Unicode normalization.`,code:`-- Input data (SQLite)
-- CREATE TABLE visits(user_id TEXT);
-- INSERT INTO visits VALUES('Ann'),('ann'),('Bo'),(NULL);
SELECT COUNT(DISTINCT user_id),
       COUNT(DISTINCT user_id COLLATE NOCASE)
FROM visits;`},"sql-halfopen-periods-20261025@v1":{title:`Events at period boundaries`,prompt:`How many rows does this SQLite query count when it matches events to periods? The full input is shown.`,hints:[`Test each event against both boundaries of each period.`,`Compare days 3 and 5 with the start and end dates. Which inequality allows equality?`],explanation:`The periods are [1, 3) and [3, 5). Day 2 matches the first, day 3 matches the second, and day 5 falls outside both. The count is 2. BETWEEN would include both endpoints, counting day 3 twice and day 5 once for a total of 4. Excluding the end avoids double counting at a shared boundary, though overlapping periods can still produce multiple matches.`,code:`-- Input data (SQLite)
-- CREATE TABLE events(id INTEGER, day INTEGER);
-- INSERT INTO events VALUES(1,2),(2,3),(3,5);
-- CREATE TABLE periods(id INTEGER, start_day INTEGER, end_day INTEGER);
-- INSERT INTO periods VALUES(1,1,3),(2,3,5);
SELECT COUNT(*) FROM events AS e
JOIN periods AS p
  ON e.day >= p.start_day AND e.day < p.end_day;`,choice_feedback:{4:`Do >= and < both allow an event exactly on the boundary?`,3:`Did you exclude the start date and include the end date?`,1:`Are both endpoints excluded by these comparisons?`}},"sql-join-foundation-01@v1":{title:`Checking a join`,prompt:`Which value does this query return?`,hints:[`Compare the values in the two join columns.`,`List the customer and order pairs that satisfy ON before counting them.`],explanation:`The order matches customer 1, producing one pair. Customer 2 has no match and drops out of the inner join, so the count is 1.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id); INSERT INTO customers VALUES(1),(2); CREATE TABLE orders(customer_id); INSERT INTO orders VALUES(1);
SELECT COUNT(*) FROM customers c JOIN orders o ON c.id=o.customer_id;`,choice_feedback:{0:`Must the columns have the same name for their values to match?`,2:`Does an inner join keep every customer from the left table?`,3:`Does joining tables add their row counts together?`}},"sql-rows-foundation-01@v1":{title:`Filtering by order amount`,prompt:`Which value does this query return?`,hints:[`Look closely at the comparison operator.`,`Try the test on an amount below 3000, one exactly at 3000, and one above it.`],explanation:`The amounts 3000 and 5000 both satisfy amount >= 3000, so COUNT(*) returns 2.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id, amount); INSERT INTO orders VALUES(1,1000),(2,3000),(3,5000);
SELECT COUNT(*) FROM orders WHERE amount >= 3000;`,choice_feedback:{1:`How does >= treat an amount exactly equal to 3000?`,3:`Did you apply WHERE before counting the rows?`,0:`Does COUNT(*) need a column name to count rows?`}},"sql-rows-foundation-02@v1":{title:`Orders without coupons`,prompt:`Which value does this query return?`,hints:[`Look at the coupon value in each row.`,`Evaluate IS NULL separately for each order, then count the rows that pass.`],explanation:`IS NULL finds missing coupon values. Orders 2 and 3 both have NULL coupons, so the count is 2.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id, coupon); INSERT INTO orders VALUES(1,'WELCOME'),(2,NULL),(3,NULL);
SELECT COUNT(*) FROM orders WHERE coupon IS NULL;`,choice_feedback:{0:`Can IS NULL test for a missing value directly?`,1:`Do rows with missing coupons automatically form a single row?`,3:`Does a coupon containing 'WELCOME' satisfy IS NULL?`}},"sql-rows-foundation-03@v1":{title:`Finding the largest order`,prompt:`Which value does this query return?`,hints:[`Check the order in which DESC arranges the amounts.`,`After locating the first row, check which column SELECT requests.`],explanation:`Sorting by amount in descending order puts (2, 7000) first. LIMIT 1 keeps that row, and SELECT id returns 2.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id, amount); INSERT INTO orders VALUES(1,2000),(2,7000),(3,4000);
SELECT id FROM orders ORDER BY amount DESC LIMIT 1;`,choice_feedback:{1:`Does DESC put smaller amounts first?`,3:`Which column does DESC apply to here?`,7e3:`Does sorting by amount also select that column for output?`}},"sql-rows-foundation-04@v1":{title:`Filtering by order status`,prompt:`Which value does this query return?`,hints:[`Compare each order's status with the values in the list.`,`Mark each row whose status matches a value in the IN list, then count the marks.`],explanation:`Two orders have status 'done' and one has status 'ready'. All three match the list, so the count is 3.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id, status); INSERT INTO orders VALUES(1,'done'),(2,'cancel'),(3,'ready'),(4,'done');
SELECT COUNT(*) FROM orders WHERE status IN ('done', 'ready');`,choice_feedback:{1:`Did you compare each status only with the last value in the list?`,2:`Did you compare each status only with the first value in the list?`,4:`Does every status in the table appear in the IN list?`}},"sql-rows-transfer-02@v1":{title:`Comparing membership tiers`,prompt:`Enter the list of IDs the query returns.`,hints:[`Evaluate COALESCE for the missing tier on row 3.`,`Write down the three values that reach the <> comparison, then compare each with 'gold'.`],explanation:`A direct comparison of NULL with 'gold' would be unknown. COALESCE changes NULL to 'none' first. Both 'silver' and 'none' differ from 'gold', so the result is [2, 3].`,code:`-- Input data (SQLite)
-- CREATE TABLE users(id, tier); INSERT INTO users VALUES(1,'gold'),(2,'silver'),(3,NULL);
SELECT id FROM users WHERE COALESCE(tier, 'none') <> 'gold' ORDER BY id;`},"sql-join-foundation-02@v1":{title:`Counting rows in a customer report`,prompt:`Which value does this query return?`,hints:[`Check how LEFT JOIN handles customers without orders.`,`List the matching orders for each customer. What does COUNT(*) do with a row whose order columns are NULL?`],explanation:`Customer 1 matches one order. The LEFT JOIN also keeps one row each for customers 2 and 3, with NULL in the order column. COUNT(*) returns 3.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id); INSERT INTO customers VALUES(1),(2),(3); CREATE TABLE orders(customer_id); INSERT INTO orders VALUES(1);
SELECT COUNT(*) FROM customers c LEFT JOIN orders o ON c.id=o.customer_id;`,choice_feedback:{1:`Does LEFT JOIN keep only matched pairs?`,2:`Is the query counting only customers without orders?`,4:`Did you add the row counts of the two input tables?`}},"sql-join-transfer-02@v2":{title:`Flagging customers without orders`,prompt:`Keep one row for each of the six customers, in customer ID order. The flag must be 1 for no orders and 0 for one or more orders. Select all expressions that fill the blank and produce the required flags.`,hints:[`Compare the joined rows for a customer with no orders and a customer with exactly one.`,`Track COUNT(*) and COUNT(o.id) separately. For the expression with IS NULL, check what COUNT does with both 0 and 1.`],explanation:`Customers 3, 5, and 6 each have one joined row with a NULL order ID. Their counts are 1 and 0, so both the zero-ID-count test and the difference of the counts give 1. For customers with orders the counts are equal and positive, so both expressions give 0. The flags are [0, 0, 1, 0, 1, 1]. Counting joined rows alone cannot distinguish zero orders from one.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id INTEGER PRIMARY KEY);
-- INSERT INTO customers VALUES(1),(2),(3),(4),(5),(6);
-- CREATE TABLE orders(id INT NOT NULL, customer_id INT);
-- INSERT INTO orders VALUES(10,1),(11,1),(12,2);
-- INSERT INTO orders VALUES(13,4),(14,4),(15,4);
SELECT ____ AS no_order
FROM customers AS c
LEFT JOIN orders AS o ON c.id = o.customer_id
GROUP BY c.id
ORDER BY c.id;`,option_explanations:[`COUNT(o.id) skips NULL, so only customers 3, 5, and 6 have a count of zero and get a flag of 1.`,`An unmatched row gives 1 - 0 = 1. For customers with orders, the two counts are equal and the difference is 0.`,`Every customer has at least one joined row, so the test yields [0, 0, 0, 0, 0, 0].`,`Both 0 and 1 from IS NULL are non-NULL, so COUNT counts joined rows and gives [2, 1, 1, 3, 1, 1].`,`Customer 2 has exactly one order and also gets flagged, giving [0, 1, 1, 0, 1, 1].`]},"sql-agg-transfer-02@v1":{title:`Team sales totals`,prompt:`Enter the list of teams the query returns.`,hints:[`Which sales reach GROUP BY after the status filter?`,`Add the remaining amounts for each team. Pay attention to how the threshold treats an exact match.`],explanation:`WHERE excludes the canceled sale of 5000. Team A totals 4000 + 3000 = 7000, and team B totals 6000. Only A meets the threshold of 7000, giving ['A'].`,code:`-- Input data (SQLite)
-- CREATE TABLE sales(team, status, amount); INSERT INTO sales VALUES('A','done',4000),('A','cancel',5000),('A','done',3000),('B','done',6000);
SELECT team FROM sales WHERE status='done' GROUP BY team HAVING SUM(amount) >= 7000 ORDER BY team;`},"sql-condition-order-20261019@v1":{title:`Checking an order filter`,prompt:`Enter the result as a list of IDs. The comments show all columns and rows in the SQLite input. NULL denotes a missing value.`,hints:[`Which operator takes precedence in SQL, AND or OR?`,`Add parentheses to show the order of evaluation. Check the amount test separately for the row with NULL.`],explanation:`AND takes precedence, so the test is done OR (open AND amount >= 100). ID 1 qualifies regardless of amount. Of the open orders, only ID 3 reaches 100. The comparison for ID 5 is unknown, so WHERE excludes it. The result is [1, 3].`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, status TEXT, amount INTEGER);
-- INSERT INTO orders VALUES(1,'done',30),(2,'open',90),(3,'open',100),(4,'cancel',200),(5,'open',NULL);
SELECT id FROM orders
WHERE status = 'done' OR status = 'open' AND amount >= 100
ORDER BY id;`},"sql-conditional-average-20261019@v1":{title:`Two measures of completed sales`,prompt:`Which row does the query return? The comments show the full SQLite input, and NULL denotes a missing value.`,hints:[`Write down what each CASE expression produces for all three orders.`,`Compare the result of an omitted ELSE with ELSE 0. How does each affect the denominator of AVG?`],explanation:`The first CASE yields [10, 30, NULL], so AVG uses two values and returns 20.0. The second yields [10, 30, 0], so AVG uses three values and rounds to 13.33. The first measures the average amount per completed order. The second measures completed sales per order across all orders.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(status TEXT, amount INTEGER);
-- INSERT INTO orders VALUES('done',10),('done',30),('open',50);
SELECT
    AVG(CASE WHEN status = 'done' THEN amount END),
    ROUND(AVG(CASE WHEN status = 'done' THEN amount ELSE 0 END), 2)
FROM orders;`,choice_feedback:{"(13.33, 13.33)":`Did you assume an omitted ELSE gives zero for an unmatched row?`,"(30.0, 13.33)":`Did you include every amount in the first average without checking the CASE condition?`,"(20.0, 20.0)":`Does AVG skip a value supplied by ELSE 0?`}},"sql-customer-totals-20261019@v1":{title:`Totals in a customer report`,prompt:`Which row does the query return? The comments show the full SQLite input. NULL denotes a missing value. WITH totals AS (...) names the result of the query in parentheses so it can be used as a table called totals.`,hints:[`How many rows does totals produce per customer?`,`Join the rows in totals to customers, then add budget and spent separately.`],explanation:`The intermediate table totals contains (1, 10) and (2, 3). Each customer contributes a budget of 10 once, and spending sums to 13, giving (20, 13). Joining the raw orders would repeat customer 1's budget and give 30. SUM(DISTINCT budget) would merge equal budgets from different customers and give just 10.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id INTEGER, budget INTEGER);
-- INSERT INTO customers VALUES(1,10),(2,10);
-- CREATE TABLE orders(customer_id INTEGER, amount INTEGER);
-- INSERT INTO orders VALUES(1,4),(1,6),(2,3);
WITH totals AS (
    SELECT customer_id, SUM(amount) AS spent
    FROM orders GROUP BY customer_id
)
SELECT SUM(c.budget), SUM(t.spent)
FROM customers AS c
LEFT JOIN totals AS t ON c.id = t.customer_id;`,choice_feedback:{"(20, 10)":`Did you include the order for customer 2 in the spending total?`,"(30, 13)":`Does the join use individual orders or the rows in totals?`,"(10, 13)":`Are two identical budgets from different customers counted only once here?`}},"sql-composite-match-20261020@v1":{title:`Counting matched orders`,prompt:`Enter the value this SQLite query returns for the full input shown.`,hints:[`Track user 1 in organization A separately from user 1 in organization B.`,`For each potential pair, check both comparisons joined by AND.`],explanation:`User 1 in A matches two orders in A, and user 1 in B matches one in B. The count is 3. Comparing only user_id would match each user to all three orders and give 6. Check whether an ID is unique globally or only within its organization.`,code:`-- Input data (SQLite)
-- CREATE TABLE users(org TEXT, user_id INTEGER);
-- INSERT INTO users VALUES('A',1),('B',1);
-- CREATE TABLE orders(org TEXT, user_id INTEGER, amount INTEGER);
-- INSERT INTO orders VALUES('A',1,10),('A',1,20),('B',1,30);
SELECT COUNT(*) FROM users AS u
JOIN orders AS o
  ON u.org = o.org AND u.user_id = o.user_id;`},"sql-unique-visitors-20261020@v1":{title:`Two counts in a visit report`,prompt:`Which result does this SQLite query return for the full input shown?`,hints:[`List the user IDs left after filtering by team.`,`Compare the number of rows with the number of distinct known IDs. Watch for repeated and missing values.`],explanation:`Team A has four visits with user IDs 1, 1, 2, and NULL. COUNT(*) counts four rows, and COUNT(DISTINCT user_id) counts two known IDs, giving (4, 2). COUNT(user_id) alone would include the repeated ID and give 3.`,code:`-- Input data (SQLite)
-- CREATE TABLE visits(team TEXT, user_id INTEGER);
-- INSERT INTO visits VALUES('A',1),('A',1),('A',2),('A',NULL),('B',3);
SELECT COUNT(*), COUNT(DISTINCT user_id)
FROM visits WHERE team = 'A';`,choice_feedback:{"(4, 3)":`Did you count NULL as a distinct user ID?`,"(3, 2)":`Does COUNT(*) skip a row when one column is NULL?`,"(5, 3)":`Did you apply the team filter before calculating both counts?`}},"sql-case-values-20261021@v1":{title:`Amounts in a report`,prompt:`Which list of values does SQLite return in ID order?`,hints:[`Check where CASE appears in the query.`,`Trace the THEN and ELSE branches for each amount. What determines the number of output rows?`],explanation:`CASE chooses a value for each row. The amount -2 takes ELSE 0, while 0 and 5 keep their original values. There is no WHERE filter, so all three rows remain and the result is [0, 0, 5].`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, amount INTEGER);
-- INSERT INTO orders VALUES(1,-2),(2,0),(3,5);
SELECT CASE WHEN amount >= 0 THEN amount ELSE 0 END
FROM orders ORDER BY id;`,choice_feedback:{"[0, 0, 0]":`Does ELSE 0 apply even when the condition is true?`,"[0, 5]":`Does CASE in the SELECT list filter out rows the way WHERE does?`,"[-2, 0, 5]":`Which branch supplies the output for a negative amount?`}},"sql-membership-duplicates-20261021@v1":{title:`Checking an ID list`,prompt:`Enter the list of IDs this SQLite query returns.`,hints:[`Does the query test each order once or build pairs of rows from two tables?`,`Check for an exact match before considering the NULL entry. What happens if a match appears more than once?`],explanation:`ID 2 matches a value in allowed. The duplicate 2 does not multiply the original row because IN tests membership once per order. IDs 1 and 3 have no match, and the NULL entry makes their tests unknown. Only [2] passes WHERE.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER);
-- INSERT INTO orders VALUES(1),(2),(3);
-- CREATE TABLE allowed(id INTEGER);
-- INSERT INTO allowed VALUES(2),(2),(NULL);
SELECT id FROM orders
WHERE id IN (SELECT id FROM allowed)
ORDER BY id;`},"sql-case-counts-20261021@v1":{title:`Comparing two counts`,prompt:`Enter the single row returned by SQLite in the form (first value, second value).`,hints:[`Write down the three values from each CASE expression.`,`What does CASE return without an ELSE when the condition fails? Compare how COUNT handles that value and zero.`],explanation:`The first CASE yields 0, 1, 0. COUNT counts every non-NULL value, including zero, so the count is 3. Without ELSE, a false or unknown condition produces NULL. The second CASE yields NULL, 1, NULL, so the result is (3, 1).`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(status TEXT);
-- INSERT INTO orders VALUES('open'),('done'),(NULL);
SELECT COUNT(CASE WHEN status = 'done' THEN 1 ELSE 0 END),
       COUNT(CASE WHEN status = 'done' THEN 1 END)
FROM orders;`},"sql-nullif-ratio-20261023@v1":{title:`Calculating ratios`,prompt:`Run this example on its own. Enter the output as a list.`,hints:[`What does NULLIF return when its two arguments are equal?`,`Trace each denominator through NULLIF, then perform the division before applying COALESCE.`],explanation:`The first ratio is 10 / 2 = 5.0. NULLIF changes a zero denominator to NULL, and a missing denominator stays NULL. Both divisions yield NULL, which COALESCE replaces with -1. All rows remain, giving [5.0, -1, -1]. The fallback of -1 is specific to this report.`,code:`-- Input data (SQLite)
-- CREATE TABLE measures(id INTEGER, amount REAL, base REAL);
-- INSERT INTO measures VALUES(1,10,2),(2,0,0),(3,9,NULL);
SELECT COALESCE(amount / NULLIF(base, 0), -1)
FROM measures ORDER BY id;`},"sql-empty-membership-20261023@v1":{title:`An empty exclusion list`,prompt:`Which value does this standalone SQLite query return? The blocked table has no rows.`,hints:[`Distinguish an empty list from a list containing one NULL.`,`Check SQLite's rule for NOT IN with an empty set, including the case where the left operand is NULL. Then apply COUNT(*).`],explanation:`In SQLite, IN with an empty set is false and NOT IN is true even for a NULL left operand. All three orders pass, so COUNT(*) returns 3. A set containing a NULL would behave differently. To exclude missing IDs in all cases, add id IS NOT NULL.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER);
-- INSERT INTO orders VALUES(1),(NULL),(2);
-- CREATE TABLE blocked(id INTEGER);
SELECT COUNT(*) FROM orders
WHERE id NOT IN (SELECT id FROM blocked);`,choice_feedback:{2:`Does a NULL on the left always fail NOT IN, even for an empty set?`,0:`Does an empty blocked table rule out every order?`,NULL:`Would an empty comparison set make COUNT(*) itself NULL?`}},"sql-clause-order-form-01@v1":{title:`Assemble an order query`,prompt:`Return the IDs of orders with an amount of at least 2000, highest ID first. Arrange all four lines in the order you would write them in SQL.`,hints:[`Start by identifying the line that names the output column.`,`Distinguish the order in which clauses are written from the order in which the database processes rows.`],explanation:`Write SELECT, FROM, WHERE, then ORDER BY. That is 2, 4, 1, 3. The database reads orders, keeps IDs 2 and 4, then sorts them in descending order to give [4, 2]. Starting with FROM or putting WHERE before FROM or after ORDER BY would cause a syntax error.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, amount INTEGER);
-- INSERT INTO orders VALUES(1,1500),(2,2000),(3,900),(4,3200);`},"sql-null-compare-form-01@v1":{title:`Checking orders without coupons`,prompt:`The query should return orders 2 and 3, each worth at least 2,000 won with no coupon (coupon is NULL). Instead it returns no rows. Which line causes the empty result?`,hints:[`Check how many rows would pass each condition on its own.`,`For a missing value, consider the difference between testing for its absence and comparing it with another value.`],explanation:`On line 7, coupon = NULL evaluates to unknown for every row. WHERE keeps only true results. Change line 7 to AND coupon IS NULL to get [2, 3]. Line 6 keeps orders 1 through 4, and the sort on line 8 leaves the row count unchanged.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, coupon TEXT, amount INTEGER);
-- INSERT INTO orders VALUES(1,'WELCOME',3000),(2,NULL,5000),(3,NULL,2000),(4,'VIP',7000),(5,NULL,1500);
SELECT id
FROM orders
WHERE amount >= 2000
  AND coupon = NULL
ORDER BY id;`,choice_feedback:{6:`Does the amount threshold exclude even orders above 2000?`,8:`Can sorting the result remove any rows?`}},"sql-group-clauses-form-01@v1":{title:`Assemble a team sales report`,prompt:`Sum only paid orders for each team. Return teams with totals of at least 5000, highest total first. Arrange all six lines in SQL order.`,hints:[`Separate the condition on individual orders from the condition on a team's total.`,`Which condition can be checked before grouping, and which needs a group total?`],explanation:`Write SELECT, FROM, WHERE, GROUP BY, HAVING, then ORDER BY. The order is 5, 2, 4, 6, 1, 3. WHERE removes the refunded order before grouping. The paid totals are 5500 for A, 1000 for B, and 8500 for C. HAVING applies the threshold to those totals, and sorting gives ['C', 'A'].`,code:`-- Input data (SQLite)
-- CREATE TABLE sales(team TEXT, amount INTEGER, status TEXT);
-- INSERT INTO sales VALUES('A',3000,'paid'),('A',2500,'paid'),('B',6000,'refund'),('B',1000,'paid'),('C',4000,'paid'),('C',4500,'paid');`},"sql-outer-count-form-01@v1":{title:`Counting orders per customer`,prompt:`Count orders for every customer, including a zero for customer 3, who has no orders. Select all expressions that produce [2, 1, 0] in the blank.`,hints:[`Sketch the joined row for customer 3. What values appear in the order columns?`,`Check which columns have a value for every actual order. Compare a missing order with an order that has a missing amount.`],explanation:`The LEFT JOIN keeps one row for customer 3 with NULL in every order column. COUNT(*) and COUNT(c.id) count that row. COUNT(o.id) skips it, while SUM(o.id IS NOT NULL) adds 0 for it and 1 for each match. Both give [2, 1, 0]. SUM(o.id) would give NULL for customer 3. Counting amounts misses order 11.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id INTEGER, name TEXT);
-- INSERT INTO customers VALUES(1,'kim'),(2,'lee'),(3,'park');
-- CREATE TABLE orders(id INTEGER, customer_id INTEGER, amount INTEGER);
-- INSERT INTO orders VALUES(10,1,3000),(11,1,NULL),(12,2,2000);
SELECT ____ AS order_count
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id
ORDER BY c.id;`,option_explanations:[`COUNT(*) counts the unmatched row for customer 3, giving [2, 1, 1].`,`COUNT(o.id) skips the NULL order ID for customer 3, giving [2, 1, 0].`,`Order 11 has a NULL amount, so customer 1 gets just one order and the result is [1, 1, 0].`,`Each matched ID contributes 1 and the unmatched row contributes 0, giving [2, 1, 0].`,`The unmatched row still has c.id = 3, so the counts are [2, 1, 1].`]},"sql-outer-filter-form-01@v1":{title:`Finding a missing customer`,prompt:`The report should show each customer's total for paid orders, with 0 for customers who have none. Only kim and lee appear. Which line causes park to disappear?`,hints:[`Find park's row immediately after the join and note its order status.`,`Follow that row through the remaining clauses. At what point does it stop qualifying?`],explanation:`The LEFT JOIN on line 8 pairs park with refunded order 13. Line 9 filters the joined rows to paid orders, removing park's only row. Move the test into ON o.customer_id = c.id AND o.status = 'paid' and remove the WHERE clause. The join then keeps park with no match, and COALESCE supplies 0. Neither grouping nor COALESCE removes the row.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id INTEGER, name TEXT);
-- INSERT INTO customers VALUES(1,'kim'),(2,'lee'),(3,'park');
-- CREATE TABLE orders(id INTEGER, customer_id INTEGER, amount INTEGER, status TEXT);
-- INSERT INTO orders VALUES(10,1,3000,'paid'),(11,1,2000,'refund'),(12,2,4000,'paid'),(13,3,5000,'refund');
SELECT c.name, COALESCE(SUM(o.amount), 0) AS paid_total
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE o.status = 'paid'
GROUP BY c.id
ORDER BY c.id;`,choice_feedback:{8:`Is park already missing immediately after the LEFT JOIN?`,6:`Can a fallback value in the SELECT list remove a row?`,10:`Would GROUP BY c.id fail to group a customer whose only order was refunded?`}},"sql-func-01@v1":{title:`Cleaning up a name`,prompt:`Which result does this standalone query return?`,hints:[`Look at the exact argument passed to LENGTH.`,`Evaluate the two SELECT expressions independently. In the nested expression, work from the inside out.`],explanation:`LENGTH(name) counts both spaces in ' kim ', giving 5. In the second expression, TRIM produces 'kim' and UPPER turns it into 'KIM'. The result is (5, 'KIM'). Trimming one expression leaves the other unchanged. Normalizing spaces and case can help group equivalent names.`,code:`-- Input data (SQLite)
-- CREATE TABLE users(id INTEGER, name TEXT);
-- INSERT INTO users VALUES(1,' kim '),(2,'LEE'),(3,'park');
SELECT LENGTH(name), UPPER(TRIM(name))
FROM users
WHERE id = 1;`,choice_feedback:{"(3, 'KIM')":`Did you trim the name before measuring its length in the first expression?`,"(5, ' KIM ')":`What text reaches UPPER after the inner function runs?`,"(5, 'Kim')":`Does UPPER capitalize only the first letter?`}},"sql-func-02@v1":{title:`Building full names`,prompt:`Which result does this standalone query return?`,hints:[`Look at the last name stored for customer 2.`,`Compare concatenating an empty string with concatenating a missing value. Think about how NULL behaves in arithmetic.`],explanation:`The || operator joins strings. For customer 1, 'O' || 'Ri' gives 'ORi'. For customer 2, a NULL last name makes the entire expression NULL without raising an error, giving ['ORi', NULL]. To keep 'Su' when the last name is missing, use COALESCE(last, '') || first. NULL + 1 also yields NULL.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id INTEGER, last TEXT, first TEXT);
-- INSERT INTO customers VALUES(1,'O','Ri'),(2,NULL,'Su');
SELECT last || first AS full_name
FROM customers
ORDER BY id;`,choices:[`['ORi', 'Su']`,`['ORi', 'NULLSu']`,`An error occurs`,`['ORi', NULL]`],answer:`['ORi', NULL]`,choice_feedback:{"['김민수', '지은']":`Did you treat a missing last name as an empty string?`,"['김민수', 'NULL지은']":`Does SQL convert NULL into the four letters 'NULL' when joining strings?`,"오류 발생":`Does combining NULL with text raise an error?`}},"sql-func-03@v1":{title:`Calculating a loan period`,prompt:`Use the loan's start and end dates. Select all expressions that return 1 (true) when inserted in the blank.`,hints:[`The dates are stored as TEXT. How does ordinary subtraction interpret those strings?`,`Compare elapsed days with counting both endpoints. For the date modifier, check the calendar at the end of October.`],explanation:`The difference between the two julianday values is 28 - 1 = 27.0 days. Counting both dates would give 28. Direct subtraction of these strings reads only the leading year, giving 2026 - 2026 = 0. Adding five days to October 28 with date() crosses into November and returns '2026-11-02'. Use a date function for elapsed time.`,code:`-- Input data (SQLite)
-- CREATE TABLE loans(id INTEGER, start_day TEXT, end_day TEXT);
-- INSERT INTO loans VALUES(1,'2026-10-01','2026-10-28');
SELECT ____
FROM loans;`,option_explanations:[`The elapsed time is 27 days, so comparing it with the inclusive count of 28 gives 0.`,`The difference in Julian days is 27.0, so the comparison with 27 gives 1.`,`Subtraction reads the leading year from each string. The difference is 0, so the test against 27 gives 0.`,`Five days after October 28 is November 2, so the comparison with '2026-11-02' gives 1.`,`The date rolls over to November 2, so comparing it with '2026-10-33' gives 0.`]},"sql-func-04@v1":{title:`Checking October sales`,prompt:`Which value does this standalone query return?`,hints:[`Compare '2026-10-31 18:20' and '2026-10-31' as strings.`,`Check how BETWEEN treats an exact endpoint and a longer string that starts with the endpoint.`],explanation:`BETWEEN includes both endpoints. As text, '2026-10-01 09:00' sorts after the lower bound, and '2026-10-31' equals the upper bound. But '2026-10-31 18:20' sorts after that upper bound, so the sum is 1000 + 2000 = 3000. To include all October times, use ordered_at >= '2026-10-01' AND ordered_at < '2026-11-01'.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, ordered_at TEXT, amount INTEGER);
-- INSERT INTO orders VALUES(1,'2026-10-01 09:00',1000);
-- INSERT INTO orders VALUES(2,'2026-10-31',2000);
-- INSERT INTO orders VALUES(3,'2026-10-31 18:20',3000);
-- INSERT INTO orders VALUES(4,'2026-11-01',500);
SELECT SUM(amount)
FROM orders
WHERE ordered_at BETWEEN '2026-10-01' AND '2026-10-31';`,choice_feedback:{6e3:`Does the upper bound automatically include every time on October 31?`,2e3:`Can a timestamp be compared with a date when both are stored as text?`,1e3:`Does BETWEEN include a value equal to the upper bound?`}},"sql-func-05@v1":{title:`Checking stock quantities`,prompt:`Stock quantities are stored as TEXT. Select all conditions that fill the blank and return [3], the ID of the only product with more than 50 units.`,hints:[`Compare the ordering of 9, 10, and 100 as numbers and as strings.`,`Check the type of the left side in each comparison. How does SQLite handle a numeric literal opposite a TEXT column?`],explanation:`When stock is compared directly with 50, 50.0, or '50', SQLite uses text comparison. '9' sorts after '5', while '10' and '100' start with '1', so those tests give [1]. Adding 0 or casting to INTEGER converts stock to a number. Only 100 exceeds 50, giving [3]. Store quantities as numbers or convert them explicitly, especially after importing a CSV file.`,code:`-- Input data (SQLite)
-- CREATE TABLE products(id INTEGER, name TEXT, stock TEXT);
-- INSERT INTO products VALUES(1,'pen','9'),(2,'cup','10');
-- INSERT INTO products VALUES(3,'book','100');
SELECT id
FROM products
WHERE ____
ORDER BY id;`,option_explanations:[`Adding 0 converts stock to numbers. Only 100 exceeds 50, so the result is [3].`,`SQLite converts 50.0 to '50.0' for this TEXT comparison. Only '9' sorts higher, giving [1].`,`The TEXT column makes SQLite compare against '50'. Only '9' sorts higher, giving [1].`,`Casting to INTEGER compares 9, 10, and 100 numerically. Only ID 3 passes, giving [3].`,`Text comparison starts with the first character. Only '9' starts above '5', giving [1].`]},"sql-func-06@v1":{title:`Totaling October orders`,prompt:`Include every October order, even those with a time of day. Select all conditions that produce a total of 6000 when inserted in the blank.`,hints:[`Test each condition against the evening order on October 31 and the order on November 1.`,`Check the exact upper bound and whether each comparison uses the full timestamp, just the date, or just the year and month.`],explanation:`The range from October 1 up to but excluding November 1 includes all three October orders. Comparing the year and month with strftime or extracting the date with date() also gives 6000. BETWEEN ending on October 31 misses the evening order and gives 3000. Ending on November 1 includes another 500 and gives 6500. The direct range comparison can use a regular index on ordered_at.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, ordered_at TEXT, amount INTEGER);
-- INSERT INTO orders VALUES(1,'2026-10-01 09:00',1000);
-- INSERT INTO orders VALUES(2,'2026-10-31',2000);
-- INSERT INTO orders VALUES(3,'2026-10-31 18:20',3000);
-- INSERT INTO orders VALUES(4,'2026-11-01',500);
SELECT SUM(amount)
FROM orders
WHERE ____;`,option_explanations:[`The range includes October 31 at 18:20 and excludes November 1, giving 1000 + 2000 + 3000 = 6000.`,`The evening timestamp sorts after '2026-10-31', so the total is only 1000 + 2000 = 3000.`,`strftime extracts '2026-10' from all three October values, including timestamps, giving 6000.`,`BETWEEN includes November 1, adding another 500 for a total of 6500.`,`date() removes the time, so the October 31 evening order is included and the total is 6000.`]},"sql-window-01@v1":{title:`Ranking tied scores`,prompt:`Which result does this standalone query return?`,hints:[`Compare how the three functions number the two people who scored 90.`,`Work out lee's position after the tie under each ranking method. Then move to choi.`],explanation:`In descending score order, kim and park have 90, lee has 85, and choi has 80. ROW_NUMBER uses names to break the tie and puts choi fourth. RANK assigns 1, 1, 3, 4. DENSE_RANK assigns 1, 1, 2, 3. For choi the result is (4, 4, 3). The choice of ranking function can change who makes a top-three list.`,code:`-- Input data (SQLite)
-- CREATE TABLE scores(name TEXT, score INTEGER);
-- INSERT INTO scores VALUES('kim',90),('lee',85);
-- INSERT INTO scores VALUES('park',90),('choi',80);
SELECT rn, rk, drk
FROM (
  SELECT name,
    ROW_NUMBER() OVER (ORDER BY score DESC, name) AS rn,
    RANK() OVER (ORDER BY score DESC) AS rk,
    DENSE_RANK() OVER (ORDER BY score DESC) AS drk
  FROM scores
)
WHERE name = 'choi';`,choice_feedback:{"(4, 3, 3)":`Does RANK leave a gap after two people tie for first?`,"(4, 4, 4)":`Does DENSE_RANK skip a number after a tie?`,"(3, 3, 3)":`Do the two tied rows share a single ROW_NUMBER?`}},"sql-window-02@v1":{title:`Numbering orders by customer`,prompt:`Which result does this standalone query return?`,hints:[`Separate the orders by customer and compare the amounts within each group.`,`Distinguish the ORDER BY inside the window from the final ORDER BY. Which one assigns the numbers?`],explanation:`For kim, descending amounts give IDs 3, 1, and 5 row numbers 1, 2, and 3. For lee, IDs 4 and 2 get 1 and 2. The window keeps every order. The outer ORDER BY displays the assigned numbers in ID order, giving [2, 2, 1, 1, 3].`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, customer TEXT, amount INTEGER);
-- INSERT INTO orders VALUES(1,'kim',3000),(2,'lee',1000);
-- INSERT INTO orders VALUES(3,'kim',5000),(4,'lee',2000);
-- INSERT INTO orders VALUES(5,'kim',1000);
SELECT ROW_NUMBER() OVER (
  PARTITION BY customer ORDER BY amount DESC
) AS rn
FROM orders
ORDER BY id;`,choice_feedback:{"[1, 1, 2, 2, 3]":`Did you assign numbers by ID within each customer instead of using the window's sort key?`,"[2, 4, 1, 3, 5]":`Did you rank all the amounts together without checking PARTITION BY?`,"[1, 2, 3, 4, 5]":`Does the final ORDER BY id assign the row numbers?`}},"sql-window-03@v1":{title:`Day-to-day sales changes`,prompt:`Calculate each day's change in sales from the previous day. The first day has no prior day for comparison. Select all expressions that produce [NULL, 30, -40] in the blank.`,hints:[`For each expression, identify which day's sales it pairs with today's. Start with the first day.`,`Check the window's sort direction, the order of subtraction, and the default value for a missing neighbor.`],explanation:`In ascending date order, LAG gives the preceding day's sales. Today's sales minus that value gives [NULL, 30, -40]. Negating the reverse subtraction gives the same result. LEAD shifts the changes to the preceding dates. A default of 0 makes the first change 100, and reversing the window order makes LAG look forward in calendar time.`,code:`-- Input data (SQLite)
-- CREATE TABLE daily(day TEXT, sales INTEGER);
-- INSERT INTO daily VALUES('2026-10-01',100);
-- INSERT INTO daily VALUES('2026-10-02',130);
-- INSERT INTO daily VALUES('2026-10-03',90);
SELECT ____ AS diff
FROM daily
ORDER BY day;`,option_explanations:[`Descending order makes LAG fetch the next day's sales. Today minus tomorrow gives [-30, 40, NULL].`,`Negating yesterday minus today gives today minus yesterday. The initial NULL stays NULL, giving [NULL, 30, -40].`,`LAG supplies yesterday's sales, with no prior row on day one. Subtraction gives [NULL, 30, -40].`,`LEAD puts tomorrow's sales minus today's on the current row, giving [30, -40, NULL].`,`The default of 0 makes the first difference 100 - 0, giving [100, 30, -40].`]},"sql-window-04@v1":{title:`The largest order per customer`,prompt:`The query should return one largest order per customer, with IDs [3, 4, 5]. It returns only [3]. Which line causes the problem?`,hints:[`How many rows in ranked receive rn = 1?`,`Check where the query specifies when to restart the numbering. Does listing a column in SELECT control that?`],explanation:`Line 8 has no PARTITION BY, so the entire table shares one sequence and only order 3, worth 5000, gets rn = 1. Use OVER (PARTITION BY customer ORDER BY amount DESC) to restart for each customer. Orders 3, 4, and 5 then rank first. The outer query can filter the window results from the CTE and sort them by ID.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, customer TEXT, amount INTEGER);
-- INSERT INTO orders VALUES(1,'kim',3000),(2,'lee',1000);
-- INSERT INTO orders VALUES(3,'kim',5000),(4,'lee',2000);
-- INSERT INTO orders VALUES(5,'park',700);
WITH ranked AS (
  SELECT id, customer, amount,
    ROW_NUMBER() OVER (ORDER BY amount DESC) AS rn
  FROM orders
)
SELECT id FROM ranked
WHERE rn = 1
ORDER BY id;`,choice_feedback:{7:`Does listing customer in SELECT automatically restart the numbering for each customer?`,12:`What row number does the first order in each window receive? Would filtering that number work if the windows were set up per customer?`,13:`Can the final sort reduce the number of rows?`}},"sql-window-05@v1":{title:`Checking running totals`,prompt:`Add one order at a time in ID order. Select all clauses that produce the running totals [100, 300, 350, 380] when inserted in the blank.`,hints:[`IDs 2 and 3 share a date. Compare their running totals when the date is the only sort key.`,`Check which rows tie under each sort order and where the default window frame ends for a tie.`],explanation:`With ORDER BY, the default frame is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW. It includes all rows tied with the current row. Sorting by day alone gives IDs 2 and 3 the same total of 350, even with the explicit RANGE clause. Sorting by id or by day and id breaks the tie and adds one row at a time. PARTITION BY day restarts the sum each day.`,code:`-- Input data (SQLite)
-- CREATE TABLE sales(id INTEGER, day TEXT, amount INTEGER);
-- INSERT INTO sales VALUES(1,'10-01',100),(2,'10-02',200);
-- INSERT INTO sales VALUES(3,'10-02',50),(4,'10-03',30);
SELECT SUM(amount) OVER (____) AS running
FROM sales
ORDER BY id;`,option_explanations:[`Each ID is unique, so the frame grows one row at a time, giving [100, 300, 350, 380].`,`The sum restarts each day. The two October 2 totals are 200 and 250, giving [100, 200, 250, 30].`,`The explicit RANGE includes both October 2 rows together, giving [100, 350, 350, 380].`,`With day alone, the default frame includes both tied rows at once, giving [100, 350, 350, 380].`,`The ID breaks the tie on October 2, so each row adds one amount, giving [100, 300, 350, 380].`]},"sql-change-01@v1":{title:`Changing account status`,prompt:`The goal was to close only dormant accounts. Run the statements in order and enter the result of the final query.`,hints:[`Check which rows the UPDATE targets.`,`Look for the end of each statement. Which statement does the WHERE clause belong to?`],explanation:`The UPDATE has no WHERE clause, so SQLite changes all three accounts to 'closed' without an error. The final count is 3. Before updating records, preview the intended rows with a SELECT using the same condition. Check the affected row count within a transaction before committing.`,code:`-- Input data (SQLite)
-- CREATE TABLE accounts(id INTEGER, owner TEXT, status TEXT);
-- INSERT INTO accounts VALUES(1,'kim','active');
-- INSERT INTO accounts VALUES(2,'lee','active');
-- INSERT INTO accounts VALUES(3,'park','dormant');
UPDATE accounts SET status = 'closed';
SELECT COUNT(*) FROM accounts WHERE status = 'closed';`,choices:[`1`,`0`,`3`,`An error occurs`]},"sql-change-02@v1":{title:`Registering members`,prompt:`Two inserts target a table with a UNIQUE constraint on email. Which result does the final query return after the statements run in order?`,hints:[`Check each attempted insert against the constraint, then list the IDs in the table.`,`How does SQLite handle multiple NULLs in a UNIQUE column? Check what OR IGNORE does when a conflict occurs.`],explanation:`ID 3 repeats 'a@example.com', so OR IGNORE skips that row. SQLite treats NULLs as distinct for a UNIQUE constraint, so ID 4 is inserted. IDs 1, 2, and 4 remain, giving 3 rows. To require an email as well as uniqueness, add NOT NULL.`,code:`-- Input data (SQLite)
-- CREATE TABLE members(id INTEGER PRIMARY KEY, email TEXT UNIQUE);
-- INSERT INTO members VALUES(1,'a@example.com'),(2,NULL);
INSERT OR IGNORE INTO members VALUES(3, 'a@example.com');
INSERT OR IGNORE INTO members VALUES(4, NULL);
SELECT COUNT(*) FROM members;`,choices:[`3`,`4`,`2`,`An error occurs`],answer:`3`,choice_feedback:{4:`Does OR IGNORE let a conflicting row into the table?`,2:`Does the second NULL violate SQLite's UNIQUE constraint?`,"오류 발생":`How does OR IGNORE affect the handling of a duplicate email?`}},"sql-change-03@v1":{title:`Checking a transfer`,prompt:`A transfer of 3,000 won from account 1 to account 2 mistakenly uses 3 as the destination ID. Which result does the final query return after the statements run in order?`,hints:[`Check how many rows each UPDATE matches.`,`Does an UPDATE that matches no rows raise an error? Track which changes reach COMMIT.`],explanation:`The first UPDATE deducts 3000 from account 1. The second matches no account with ID 3 and finishes without an error. COMMIT saves the debit, so the balances are [7000, 5000] and no account receives the money. An application should check the affected row count after each update and roll back if either count differs from one.`,code:`-- Input data (SQLite)
-- CREATE TABLE accounts(id INTEGER, balance INTEGER);
-- INSERT INTO accounts VALUES(1,10000),(2,5000);
BEGIN;
UPDATE accounts SET balance = balance - 3000 WHERE id = 1;
UPDATE accounts SET balance = balance + 3000 WHERE id = 3;
COMMIT;
SELECT balance FROM accounts ORDER BY id;`,choices:[`[10000, 5000]`,`[7000, 5000]`,`[7000, 8000]`,`An error occurs`],answer:`[7000, 5000]`,choice_feedback:{"[10000, 5000]":`Would a missing target automatically roll back the entire transaction?`,"[7000, 8000]":`Can the database substitute another account if the specified ID has no match?`,"오류 발생":`Does an UPDATE have to match a row to run successfully?`}},"sql-change-04@v1":{title:`Receiving new stock`,prompt:`Add incoming quantities to existing items and insert any new items. Select all clauses that produce [2, 3, 15] when inserted in the blank.`,hints:[`Identify the item that conflicts with an existing key and the item that is new.`,`For the conflicting item, write down the quantity already in stock and the incoming quantity. Which one does each column reference use?`],explanation:`Only 'pen' conflicts. The new 'book' row is inserted normally. In DO UPDATE, qty and stock.qty both refer to the existing 10, while excluded.qty refers to the incoming 5. Adding either existing reference to excluded.qty gives 15. Replacing the quantity gives 5, skipping the conflict leaves 10, and adding the existing value twice gives 20. In book, cup, pen order the target is [2, 3, 15].`,code:`-- Input data (SQLite)
-- CREATE TABLE stock(item TEXT PRIMARY KEY, qty INTEGER);
-- INSERT INTO stock VALUES('pen',10),('cup',3);
INSERT INTO stock VALUES('pen', 5), ('book', 2)
ON CONFLICT(item) ____;
SELECT qty FROM stock ORDER BY item;`,option_explanations:[`DO NOTHING skips the conflicting pen row, leaving 10 and giving [2, 3, 10].`,`Both qty references use the existing 10, so the sum is 20 and the result is [2, 3, 20].`,`stock.qty is 10 and excluded.qty is 5. Their sum gives 15 pens and the result [2, 3, 15].`,`The unqualified qty is the existing 10. Adding the incoming 5 gives [2, 3, 15].`,`Assigning excluded.qty replaces the existing 10 with 5, giving [2, 3, 5].`]},"sql-change-05@v1":{title:`Removing customers without orders`,prompt:`Delete customers 2 and 3, who have never placed an order, and keep customer 1. Select all conditions that make the final query return 1.`,hints:[`One order has a NULL customer_id. For customer 2, evaluate each condition as true, false, or unknown.`,`List the values returned by each subquery. Compare a membership test with a search for a matching row, remembering that DELETE acts only on true conditions.`],explanation:`With (1, NULL), NOT IN is unknown for customers 2 and 3. Neither is deleted, so 3 remain. DISTINCT still leaves the NULL. Filtering out NULL or replacing it with 0 works for these IDs. NOT EXISTS checks for matching orders directly. All three approaches leave only customer 1. Preview the rows with SELECT before running a deletion.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id INTEGER, name TEXT);
-- INSERT INTO customers VALUES(1,'kim'),(2,'lee');
-- INSERT INTO customers VALUES(3,'park');
-- CREATE TABLE orders(id INTEGER, customer_id INTEGER);
-- INSERT INTO orders VALUES(10,1),(11,NULL);
DELETE FROM customers
WHERE ____;
SELECT COUNT(*) FROM customers;`,option_explanations:[`The NULL in (1, NULL) makes the test unknown for customers 2 and 3. No rows are deleted, leaving 3.`,`Filtering out NULL leaves only ID 1 in the subquery. Customers 2 and 3 are deleted, leaving 1.`,`Only customer 1 has a matching order. NOT EXISTS removes customers 2 and 3, leaving 1.`,`DISTINCT keeps the NULL in (1, NULL), so the test never becomes true and all 3 customers remain.`,`COALESCE produces (1, 0). Customers 2 and 3 are outside that list and are deleted, leaving 1.`]},"sql-minmax-01@v1":{title:`Product price ranges`,prompt:`Which result does this standalone query return?`,hints:[`Consider the missing price for 'cup'. Must all three aggregates draw their results from the same row?`,`Check how MIN and MAX handle NULL. Then compare the names in text order separately from the prices.`],explanation:`MIN and MAX skip the NULL price, leaving a minimum of 800 and a maximum of 15000. MAX(name) compares names independently. The order is book, cup, note, pen, so the result is (800, 15000, 'pen'). To find the most expensive product's name, sort by price DESC and use LIMIT 1.`,code:`-- Input data (SQLite)
-- CREATE TABLE products(name TEXT, price INTEGER);
-- INSERT INTO products VALUES('pen',1200),('cup',NULL);
-- INSERT INTO products VALUES('book',15000),('note',800);
SELECT MIN(price), MAX(price), MAX(name)
FROM products;`,choice_feedback:{"(NULL, 15000, 'pen')":`Does MIN treat NULL as the lowest price?`,"(800, 15000, 'book')":`Does MAX(name) retrieve the name from the row with the highest price?`,"(800, 15000, NULL)":`Can MAX compare text values?`}},"sql-cross-01@v1":{title:`Counting coupon deliveries`,prompt:`Enter the value returned by this standalone query.`,hints:[`Look for a join condition between the two tables in FROM.`,`For a single customer, how many coupon rows can form a pair? Repeat the count for each customer.`],explanation:`Listing tables with a comma and no join condition creates a cross join. Each of the three customers pairs with both coupons, giving 3 × 2 = 6 rows. This can be useful for sending every coupon to every customer. An accidental cross join can multiply rows and inflate totals.`,code:`-- Input data (SQLite)
-- CREATE TABLE customers(id INTEGER, name TEXT);
-- INSERT INTO customers VALUES(1,'kim'),(2,'lee');
-- INSERT INTO customers VALUES(3,'park');
-- CREATE TABLE coupons(code TEXT);
-- INSERT INTO coupons VALUES('A'),('B');
SELECT COUNT(*)
FROM customers, coupons;`,choices:[`3`,`5`,`6`,`An error occurs`]},"sql-window-06@v1":{title:`Previous quantities by dock`,prompt:`Which list does the query return?`,hints:[`Write out the rows for each dock separately. Distinguish calculation order from display order.`,`Attach a previous quantity to each row, then move the rows into the order specified by the final sort.`],explanation:`LAG works in ascending ID order within each dock. At dock A, IDs 1, 3, and 5 get 0, 41, and 46. At dock B, IDs 2 and 4 get 0 and 9. The final ORDER BY displays these rows in descending ID order, giving [46, 9, 41, 0, 0]. It leaves the window calculation unchanged.`,code:`-- Input data (SQLite)
-- CREATE TABLE loads(id INTEGER, dock TEXT, qty INTEGER);
-- INSERT INTO loads VALUES(1,'A',41);
-- INSERT INTO loads VALUES(2,'B',9);
-- INSERT INTO loads VALUES(3,'A',46);
-- INSERT INTO loads VALUES(4,'B',14);
-- INSERT INTO loads VALUES(5,'A',40);
SELECT LAG(qty, 1, 0) OVER (
  PARTITION BY dock ORDER BY id
) AS prev
FROM loads
ORDER BY id DESC;`,choice_feedback:{"[14, 46, 9, 41, 0]":`Did you look up the preceding ID across all docks together?`,"[0, 0, 40, 14, 46]":`Does the final descending sort also reverse the order inside the window?`,"[40, 14, 46, 9, 41]":`Did you use the current row's quantity as the value returned by LAG?`}},"sql-window-07@v1":{title:`Tied top scores by team`,prompt:`Keep every check tied for the highest score on its team. Select all expressions that produce [1, 2, 4, 5] when inserted in the blank.`,hints:[`Does the report need one row per team or every row tied for first?`,`Compare how each function handles first place and the next rank. Does a second sort key vary within the team?`],explanation:`RANK and DENSE_RANK both give every top score in a team rank 1. Their handling of later ranks makes no difference to this filter. Adding team as a sort key preserves ties because it is constant within each partition. ROW_NUMBER gives first place to only one row per team. Ranking across all teams keeps only team A's top scores.`,code:`-- Input data (SQLite)
-- CREATE TABLE checks(id INTEGER, team TEXT, score INTEGER);
-- INSERT INTO checks VALUES(1,'A',8);
-- INSERT INTO checks VALUES(2,'A',8);
-- INSERT INTO checks VALUES(3,'A',5);
-- INSERT INTO checks VALUES(4,'B',6);
-- INSERT INTO checks VALUES(5,'B',6);
WITH r AS (
  SELECT id, ____ AS pos
  FROM checks
)
SELECT id FROM r
WHERE pos = 1
ORDER BY id;`,option_explanations:[`RANK gives first place to both scores of 8 in A and both scores of 6 in B, giving [1, 2, 4, 5].`,`ROW_NUMBER gives 1 only to the lowest ID among each team's top scores, leaving [1, 4].`,`DENSE_RANK gives every team leader rank 1, so the filter keeps [1, 2, 4, 5].`,`Ranking across all teams gives first place only to the two scores of 8. The scores of 6 rank third, leaving [1, 2].`,`The team name is constant within each partition, so it preserves the ties and gives [1, 2, 4, 5].`]},"sql-window-08@v1":{title:`The first change in a reporting period`,prompt:`Compare each incoming quantity with the preceding ID's quantity in the full history, but report only IDs 3 and up. The query returns [15, 10, -3]. Which single line should you delete to get [-3, 10, -3]? Leave all other lines unchanged.`,hints:[`Identify the first row in the report and the earlier row it needs for comparison. Are both available for the calculation?`,`For each WHERE clause, check whether the previous quantity has already been calculated when the filter runs.`],explanation:`Line 12 removes IDs 1 and 2 before LAG runs. ID 3 then has no preceding row, so LAG uses 0 and the change is 15. Delete line 12 to let LAG see the preceding quantity of 18. The first change becomes 15 - 18 = -3. The outer filter limits the report to IDs 3 and up, giving [-3, 10, -3].`,code:`-- Input data (SQLite)
-- CREATE TABLE moves(id INTEGER, qty INTEGER);
-- INSERT INTO moves VALUES(1,12);
-- INSERT INTO moves VALUES(2,18);
-- INSERT INTO moves VALUES(3,15);
-- INSERT INTO moves VALUES(4,25);
-- INSERT INTO moves VALUES(5,22);
WITH prev AS (
  SELECT id, qty,
    LAG(qty, 1, 0) OVER (ORDER BY id) AS old
  FROM moves
  WHERE id >= 3
)
SELECT qty - old FROM prev
WHERE id >= 3
ORDER BY id;`,choice_feedback:{10:`Does the default of 0 apply to the first displayed row even if LAG can see an earlier row?`,11:`Does FROM automatically restrict its input to the final reporting period?`,15:`Can the outer filter change a previous value already calculated inside the query?`}},"sql-change-06@v2":{title:`Adjusting bin quantities`,prompt:`Run the statements in order. Which result does the final query return?`,hints:[`Record the quantities just before BEGIN, then record the changes that follow it.`,`Which point in time should ROLLBACK restore? Apply the same boundary to both rows.`],explanation:`The first update runs before BEGIN and raises the quantity for ID 1 to 10. Inside the transaction the quantities for IDs 1 and 2 change to 6 and 2. ROLLBACK undoes both changes in that transaction and restores the state just before BEGIN, giving [10, 6].`,code:`-- Input data (SQLite)
-- CREATE TABLE bins(id INTEGER, qty INTEGER);
-- INSERT INTO bins VALUES(1,8);
-- INSERT INTO bins VALUES(2,6);
-- INSERT INTO bins VALUES(3,4);
-- INSERT INTO bins VALUES(4,3);
-- INSERT INTO bins VALUES(5,9);
UPDATE bins SET qty = qty + 2 WHERE id = 1;
BEGIN;
UPDATE bins SET qty = qty - 4 WHERE id <= 2;
ROLLBACK;
SELECT qty FROM bins WHERE id <= 2 ORDER BY id;`,choice_feedback:{"[8, 6]":`Does ROLLBACK reach back to the update completed before BEGIN?`,"[6, 2]":`Does ROLLBACK make the changes inside the transaction permanent?`,"[10, 2]":`Would ROLLBACK undo only the first row affected by the update?`}},"sql-change-07@v2":{title:`Registering a batch of codes`,prompt:`How many rows are in the codes table after the INSERT?`,hints:[`Check each of the four proposed rows against the column constraints.`,`When one INSERT contains both valid rows and conflicts, how much of the statement does IGNORE skip?`],explanation:`The repeated 'Q' violates UNIQUE, and NULL violates NOT NULL. INSERT OR IGNORE skips just those two rows and inserts 'U' and 'V'. The five original rows plus two new ones give 7.`,code:`-- Input data (SQLite)
-- CREATE TABLE codes(id INTEGER PRIMARY KEY, code TEXT UNIQUE NOT NULL);
-- INSERT INTO codes VALUES(1,'P');
-- INSERT INTO codes VALUES(2,'Q');
-- INSERT INTO codes VALUES(3,'R');
-- INSERT INTO codes VALUES(4,'S');
-- INSERT INTO codes VALUES(5,'T');
INSERT OR IGNORE INTO codes VALUES
(6,'Q'),(7,NULL),(8,'U'),(9,'V');
SELECT COUNT(*) FROM codes;`,choice_feedback:{5:`Would one conflict cause all valid rows in the same INSERT to be skipped?`,8:`Did you check the NOT NULL constraint as well as UNIQUE?`,9:`Does OR IGNORE disable the constraints for all four rows?`}},"sql-change-08@v2":{title:`Closing out lot quantities`,prompt:`Arrange the statements, using each exactly once, so the final query returns [14, 18, 22, 26, 5].`,hints:[`Track the target quantities of the original rows separately from the quantity for the new row, ID 6.`,`At each step, list the rows present and check which ones meet the deletion condition.`],explanation:`Adding 3 and then doubling gives [10, 14, 18, 22, 26]. Deleting quantities below 12 removes ID 1. Insert ID 6 afterward so its quantity of 5 survives unchanged. The order is 5, 3, 2, 4, 1, giving [14, 18, 22, 26, 5]. Reversing the arithmetic or inserting earlier changes the result.`,code:`-- Input data (SQLite)
-- CREATE TABLE lots(id INTEGER, qty INTEGER);
-- INSERT INTO lots VALUES(1,2);
-- INSERT INTO lots VALUES(2,4);
-- INSERT INTO lots VALUES(3,6);
-- INSERT INTO lots VALUES(4,8);
-- INSERT INTO lots VALUES(5,10);`},"sql-func-07@v1":{title:`A missing ticket suffix`,prompt:`Which row does the query return?`,hints:[`Mark the expression enclosed by each COALESCE call.`,`Follow each concatenation in order. At what point is a missing value replaced, and what remains to be joined?`],explanation:`The tail is NULL, so the first concatenation yields NULL and the outer COALESCE replaces the entire result with 'NA'. The second expression replaces only the tail with 'NA' before joining it to 'bay-'. The result is ('NA', 'bay-NA').`,code:`-- Input data (SQLite)
-- CREATE TABLE tickets(id INTEGER, head TEXT, tail TEXT);
-- INSERT INTO tickets VALUES(1,'bin','a1');
-- INSERT INTO tickets VALUES(2,'rail','b2');
-- INSERT INTO tickets VALUES(3,'bay',NULL);
-- INSERT INTO tickets VALUES(4,'shed','d4');
-- INSERT INTO tickets VALUES(5,'yard','e5');
SELECT COALESCE(head || '-' || tail, 'NA'),
  head || '-' || COALESCE(tail, 'NA')
FROM tickets
WHERE id = 3;`,choices:[`('bay-NA', 'bay-NA')`,`('NA', 'NA')`,`(NULL, 'bay-NA')`,`('NA', 'bay-NA')`],answer:`('NA', 'bay-NA')`,choice_feedback:{"('bay-대기', 'bay-대기')":`Does COALESCE around a whole concatenation replace only the missing tail?`,"('대기', '대기')":`Can COALESCE around tail alone replace the entire second label?`,"(NULL, 'bay-대기')":`Can COALESCE handle a NULL produced by an expression as well as one stored in a column?`}},"sql-func-08@v3":{title:`Choosing packs for dispatch`,prompt:`Return the IDs of the two packs with the smallest quantities, putting the lower ID first in a tie. Which line must change to get [1, 3] instead of [4, 2]?`,hints:[`Work out which ordering puts IDs 4 and 2 first.`,`Compare 100 and 17 as text and as numbers. Which sort determines the two rows retained by LIMIT?`],explanation:`The qty column stores text, so '100' sorts before '17', putting IDs 4 and 2 first. Change line 13 to ORDER BY CAST(qty AS INTEGER), id. Quantities 2 and 9 then come first, giving [1, 3]. Changing only the sort in picked cannot fix the result because the outer query sorts again before LIMIT.`,code:`-- Input data (SQLite)
-- CREATE TABLE pack(id INTEGER, qty TEXT);
-- INSERT INTO pack VALUES(1,'2');
-- INSERT INTO pack VALUES(2,'17');
-- INSERT INTO pack VALUES(3,'9');
-- INSERT INTO pack VALUES(4,'100');
-- INSERT INTO pack VALUES(5,'25');
WITH picked AS (
  SELECT id, qty FROM pack
  ORDER BY qty, id
)
SELECT id FROM picked
ORDER BY qty, id
LIMIT 2;`,choice_feedback:{10:`Does the order inside picked take precedence over the outer ORDER BY?`,14:`Does LIMIT take its rows from the input order or the final sorted order?`}},"sql-func-09@v2":{title:`Moving shifts`,prompt:`Arrange the statements, using each exactly once, so the final query returns 2. Keep the date strings in the conditions unchanged.`,hints:[`Find the point when each stored string exactly matches a condition's date string.`,`After each update, look for newly eligible rows. Will an earlier update run again automatically?`],explanation:`First, date(at) removes the times so the stored dates can match the conditions. Moving ID 1 forward one day from June 30 puts it on July 1 alongside ID 3. The next update moves both rows forward two days to July 3. The order is 3, 4, 1, 2, and the final count is 2. Each UPDATE tests the values present when it runs.`,code:`-- Input data (SQLite)
-- CREATE TABLE turns(id INTEGER, at TEXT);
-- INSERT INTO turns VALUES(1,'2030-06-30 18:00');
-- INSERT INTO turns VALUES(2,'2030-06-29 07:00');
-- INSERT INTO turns VALUES(3,'2030-07-01 09:00');
-- INSERT INTO turns VALUES(4,'2030-07-02 11:00');
-- INSERT INTO turns VALUES(5,'2030-06-28 15:00');`},"sql-join-04@v2":{title:`Counting bookings and scans`,prompt:`Sum each booking's cost once and count bookings with at least one scan. Count separate bookings even when their costs are equal. Select all queries that produce (150, 3) in the blank.`,hints:[`Track how often each booking's cost appears after the join and how many right-hand IDs are counted.`,`Check what each query does with repeated booking IDs and with an ID that appears only once.`],explanation:`One row per scanned booking lets each of the five bookings contribute its cost once. The sum is 150, and IDs 1, 2, and 3 have scans. GROUP BY and UNION each produce one row per scanned ID. Using raw scans gives (215, 5), and UNION ALL doubles the scans, giving (385, 10). HAVING COUNT(*) > 1 omits ID 2 from s, so only two IDs match even though the sum stays 150.`,code:`-- Input data (SQLite)
-- CREATE TABLE bookings(id INTEGER, cost INTEGER);
-- INSERT INTO bookings VALUES(1,40);
-- INSERT INTO bookings VALUES(2,40);
-- INSERT INTO bookings VALUES(3,25);
-- INSERT INTO bookings VALUES(4,15);
-- INSERT INTO bookings VALUES(5,30);
-- CREATE TABLE scans(booking_id INTEGER, slot TEXT);
-- INSERT INTO scans VALUES(1,'s1');
-- INSERT INTO scans VALUES(1,'s2');
-- INSERT INTO scans VALUES(2,'s3');
-- INSERT INTO scans VALUES(3,'s4');
-- INSERT INTO scans VALUES(3,'s5');
WITH s AS (
  ____
)
SELECT SUM(b.cost), COUNT(s.booking_id)
FROM bookings AS b
LEFT JOIN s ON s.booking_id = b.id;`,option_explanations:[`GROUP BY produces one row for each of IDs 1, 2, and 3, so each booking joins once and the result is (150, 3).`,`UNION ALL doubles the scans. IDs 1 and 3 match four times each and ID 2 twice, giving (385, 10).`,`The raw scans repeat the costs for bookings 1 and 3 and yield five matches, giving (215, 5).`,`HAVING excludes ID 2 from s. The left join keeps all costs but finds only two matching IDs, giving (150, 2).`,`UNION keeps one copy of each scanned ID across the combined result, so IDs 1, 2, and 3 give (150, 3).`]},"sql-window-09@v1":{title:`Two tie-breaking orderings`,prompt:`Which row does the query return? Read the columns from left to right.`,hints:[`List the columns each window uses to compare rows.`,`Group rows that match on every sort key in each window. Where does id 3 fall?`],explanation:`IDs 2 and 3 share the highest score, so both a and c are 1. For b, the window sorts by score and then by id. ID 2 comes first and id 3 comes second, giving (1, 2, 1). A second sort key inside OVER can change which rows tie.`,code:`-- Input data (SQLite)
-- CREATE TABLE marks(id INTEGER, score INTEGER);
-- INSERT INTO marks VALUES(1,7);
-- INSERT INTO marks VALUES(2,9);
-- INSERT INTO marks VALUES(3,9);
-- INSERT INTO marks VALUES(4,4);
-- INSERT INTO marks VALUES(5,6);
WITH r AS (
  SELECT id,
    RANK() OVER (ORDER BY score DESC) AS a,
    RANK() OVER (ORDER BY score DESC, id) AS b,
    DENSE_RANK() OVER (ORDER BY score DESC) AS c
  FROM marks
)
SELECT a, b, c FROM r WHERE id = 3;`,choice_feedback:{"(1, 1, 1)":`Does adding id to the window order affect which rows tie?`,"(2, 2, 2)":`Do both ranking functions assign a unique number to every row with the same score?`,"(1, 3, 1)":`Is the id itself a rank, or does it determine a position?`}},"sql-window-10@v1":{title:`Interleaved lane records`,prompt:`Select all clauses that give running quantities for each lane in id order, producing [5, 7, 3, 13, 10].`,hints:[`Find rows from the same lane, even when they appear far apart.`,`Check the grouping, the order within each group and the rows included in each sum.`],explanation:`Lane R has running totals of 5, 3 and 13 at IDs 1, 3 and 4. Lane S has 7 and 10 at IDs 2 and 5. Displaying them in id order gives the target list. With unique IDs, the default frame and an explicit ROWS frame from the start through the current row cover the same rows. Omitting the partition mixes lanes, DESC reverses the accumulation, and partitioning by id isolates each row.`,code:`-- Input data (SQLite)
-- CREATE TABLE flows(id INTEGER, lane TEXT, qty INTEGER);
-- INSERT INTO flows VALUES(1,'R',5);
-- INSERT INTO flows VALUES(2,'S',7);
-- INSERT INTO flows VALUES(3,'R',-2);
-- INSERT INTO flows VALUES(4,'R',10);
-- INSERT INTO flows VALUES(5,'S',3);
SELECT SUM(qty) OVER (
  ____
) AS running
FROM flows
ORDER BY id;`,option_explanations:[`Summing both lanes together in id order gives [5, 12, 10, 20, 23].`,`Unique IDs let the default frame advance one row at a time. R totals 5, 3, 13 and S totals 7, 10.`,`Working backward within each lane gives [13, 10, 8, 10, 3] in display order.`,`The frame starts at the first row in each lane and ends at the current row, giving R 5, 3, 13 and S 7, 10.`,`Each id has its own partition, so the result is just the original quantities, [5, 7, -2, 10, 3].`]},"sql-window-11@v3":{title:`Two records ahead`,prompt:`In ascending id order, each row should show the quantity two records ahead. The result is [0, 0, 6, 9, 4] instead of [4, 8, 7, 0, 0]. Which line causes the error?`,hints:[`Which ordering defines what counts as two records ahead?`,`Write down the source id for each quantity, then arrange the rows in final display order.`],explanation:`LEAD looks two rows ahead in the order inside OVER. In the sequence 5, 4, 3, 2, 1, IDs 3, 4 and 5 pull quantities from IDs 1, 2 and 3 respectively. IDs 1 and 2 fall back to 0. Change line 12 to SELECT LEAD(qty, 2, 0) OVER (ORDER BY id) AS later. The sort in picked cannot override the window order, and the final ORDER BY only arranges the results.`,code:`-- Input data (SQLite)
-- CREATE TABLE moves(id INTEGER, qty INTEGER);
-- INSERT INTO moves VALUES(1,6);
-- INSERT INTO moves VALUES(2,9);
-- INSERT INTO moves VALUES(3,4);
-- INSERT INTO moves VALUES(4,8);
-- INSERT INTO moves VALUES(5,7);
WITH picked AS (
  SELECT id, qty FROM moves
  ORDER BY id DESC
)
SELECT LEAD(qty, 2, 0) OVER (ORDER BY id DESC) AS later
FROM picked
ORDER BY id;`,choice_feedback:{10:`Does the sort in picked take precedence over the order specified in the window?`,14:`Can the final display order change which row supplies the quantity?`}},"sql-change-09@v1":{title:`Repeated stock deliveries`,prompt:`Run the statements in order. What does the final SELECT return?`,hints:[`Record the current stock after processing each incoming row.`,`Keep the stored quantity and the incoming quantity in separate columns as you trace the changes.`],explanation:`The first bin delivery adds 2 to 5, making 7. The next adds 4 to that 7, making 11. Each excluded.qty comes from the current incoming row. Only yard adds a new item, so the table has six rows and the result is (11, 6).`,code:`-- Input data (SQLite)
-- CREATE TABLE stock(item TEXT PRIMARY KEY, qty INTEGER);
-- INSERT INTO stock VALUES('bin',5);
-- INSERT INTO stock VALUES('tray',6);
-- INSERT INTO stock VALUES('seal',4);
-- INSERT INTO stock VALUES('cart',3);
-- INSERT INTO stock VALUES('rack',9);
INSERT INTO stock VALUES('bin',2),('bin',4),('yard',3)
ON CONFLICT(item) DO UPDATE
SET qty = qty + excluded.qty;
SELECT qty, (SELECT COUNT(*) FROM stock)
FROM stock WHERE item = 'bin';`,choice_feedback:{"(9, 6)":`Does each conflict start with the original stock level?`,"(4, 6)":`Does DO UPDATE simply copy the last delivery amount even when SET contains a calculation?`,"(5, 6)":`Does every ON CONFLICT clause skip the incoming row without evaluating an update?`}},"sql-change-10@v1":{title:`Cleaning up held stock`,prompt:`Deleting rows with a NULL or zero quantity should leave [3, 4, 5], but the query returns [1, 2, 3, 4, 5]. Which line causes this?`,hints:[`Evaluate the two tests separately for each row.`,`Combine the results, including any unknown values. Which rows make the full condition true?`],explanation:`At zero, qty IS NULL is false. At NULL, qty = 0 is unknown. The AND condition is never true, so nothing is deleted. Change line 9 to WHERE qty = 0 OR qty IS NULL; to remove only IDs 1 and 2. The negative quantity at id 3 meets neither test.`,code:`-- Input data (SQLite)
-- CREATE TABLE holds(id INTEGER, qty INTEGER);
-- INSERT INTO holds VALUES(1,NULL);
-- INSERT INTO holds VALUES(2,0);
-- INSERT INTO holds VALUES(3,-1);
-- INSERT INTO holds VALUES(4,3);
-- INSERT INTO holds VALUES(5,2);
DELETE FROM holds
WHERE qty = 0 AND qty IS NULL;
SELECT id FROM holds
ORDER BY id;`,choice_feedback:{8:`Does a later SELECT in the same transaction need a COMMIT to see a deletion?`,10:`Can selecting id change which rows an earlier DELETE targeted?`,11:`Can sorting the IDs bring deleted rows back?`}},"sql-change-11@v2":{title:`Stock in the first bin`,prompt:`BEGIN has already run. Arrange all four blocks, using each once, so the final query returns [10, 6, 4, 3, 9]. Put the query last.`,hints:[`Mark where the open transaction ends. Which changes fall inside it?`,`Trace the first quantity up to the SELECT for each possible sequence.`],explanation:`Adding 7 inside the transaction raises the first quantity to 12. ROLLBACK restores 5, and doubling it afterward gives 10. The order is 4, 1, 3, 2. Rolling back both changes leaves 5, while applying both after the rollback gives more than 10.`,code:`-- Input data (SQLite)
-- CREATE TABLE bins(id INTEGER, qty INTEGER);
-- INSERT INTO bins VALUES(1,5);
-- INSERT INTO bins VALUES(2,6);
-- INSERT INTO bins VALUES(3,4);
-- INSERT INTO bins VALUES(4,3);
-- INSERT INTO bins VALUES(5,9);
BEGIN;`},"sql-func-10@v1":{title:`Quantities with unit labels`,prompt:`Which row does the query return? Read the columns from left to right.`,hints:[`Consider which expressions work with text and which use numbers.`,`Check what happens to the leading digit and the letters in each expression.`],explanation:`The || operator converts 2 to text and appends it to '8box', giving '8box2'. Addition reads the leading 8 as a number and adds 2 to get 10. CAST to INTEGER also reads the leading 8, so the row is ('8box2', 10, 8).`,code:`-- Input data (SQLite)
-- CREATE TABLE labels(id INTEGER, qty TEXT);
-- INSERT INTO labels VALUES(1,'6tray');
-- INSERT INTO labels VALUES(2,'4roll');
-- INSERT INTO labels VALUES(3,'8box');
-- INSERT INTO labels VALUES(4,'9bag');
-- INSERT INTO labels VALUES(5,'2kit');
SELECT qty || 2, qty + 2, CAST(qty AS INTEGER)
FROM labels
WHERE id = 3;`,choice_feedback:{"('10', 10, 8)":`Does concatenation add the numeric parts before returning text?`,"('8box2', '8box2', 8)":`Does a TEXT column make the + operator join strings?`,"('8box2', 10, 0)":`Do letters after a digit prevent CAST from reading the leading number?`}},"sql-func-11@v1":{title:`Measuring a shift`,prompt:`Both timestamps use the same time zone. Select all expressions that return 12.0 for the elapsed time in hours at id 3.`,hints:[`Identify the unit of each result. Is it days or hours?`,`Check whether each expression keeps the time of day and how it handles a fraction of a day.`],explanation:`The julianday difference is 0.5 days. Multiplying by 24 or dividing by 1/24 of a day gives 12.0 hours. Scaling each timestamp before subtracting also gives 12.0 here. Applying date first loses the time difference and gives 0.0. Leaving the difference in days gives 0.5.`,code:`-- Input data (SQLite)
-- CREATE TABLE spans(id INTEGER, started TEXT, ended TEXT);
-- INSERT INTO spans VALUES(1,'2033-08-11 06:00','2033-08-11 18:00');
-- INSERT INTO spans VALUES(2,'2033-08-12 01:00','2033-08-12 13:00');
-- INSERT INTO spans VALUES(3,'2033-08-13 06:00','2033-08-13 18:00');
-- INSERT INTO spans VALUES(4,'2033-08-14 08:00','2033-08-14 20:00');
-- INSERT INTO spans VALUES(5,'2033-08-15 03:00','2033-08-15 15:00');
SELECT ____
FROM spans
WHERE id = 3;`,option_explanations:[`Multiplying the difference of 0.5 days by 24 gives 12.0 hours.`,`Both dates become '2033-08-13', so the difference stays 0.0 even after scaling.`,`Real division gives 1.0 / 24 days per hour. Dividing 0.5 days by that value gives 12.0.`,`The difference is in days, so twelve hours appears as 0.5.`,`Scaling both Julian day numbers by 24 before subtracting gives 12.0 here.`]},"sql-func-12@v2":{title:`Checking empty tags`,prompt:`Select all conditions that return [1, 2], keeping only tags that are NULL or empty after trimming spaces from both ends.`,hints:[`Compare an empty string, a string of spaces and NULL.`,`Check how each comparison handles NULL and whether the fallback text also appears in the data.`],explanation:`ID 1 has NULL, and id 2 becomes an empty string after TRIM. Testing the two cases separately with OR works, as does converting NULL to an empty string before or after trimming. Using 'WT' as both fallback and comparison value includes the real 'WT' at id 3 and misses id 2, giving [1, 3]. Testing only for an empty string misses id 1.`,code:`-- Input data (SQLite)
-- CREATE TABLE tags(id INTEGER, tag TEXT);
-- INSERT INTO tags VALUES(1,NULL);
-- INSERT INTO tags VALUES(2,'   ');
-- INSERT INTO tags VALUES(3,'WT');
-- INSERT INTO tags VALUES(4,'mark a');
-- INSERT INTO tags VALUES(5,'seal');
SELECT id FROM tags
WHERE ____
ORDER BY id;`,choices:[`TRIM(tag) IS NULL OR TRIM(tag) = ''`,`COALESCE(TRIM(tag), 'WT') = 'WT'`,`TRIM(COALESCE(tag, '')) = ''`,`COALESCE(TRIM(tag), '') = ''`,`TRIM(tag) = ''`],option_explanations:[`IS NULL matches id 1, and the empty string test matches id 2 after trimming.`,`The fallback and the actual 'WT' match, while the trimmed empty string does not. The result is [1, 3].`,`Replacing NULL first makes both IDs 1 and 2 empty after trimming.`,`TRIM leaves NULL unchanged for id 1, so COALESCE supplies ''. The spaces at id 2 already trim to ''.`,`Only id 2 matches. Comparing NULL with '' does not yield true.`]},"sql-join-05@v1":{title:`Routes and permits`,prompt:`Which row does the query return? Read the columns from left to right.`,hints:[`For each route, count the matches that satisfy the entire ON condition.`,`Fill in the permit columns for unmatched routes. What does each COUNT measure?`],explanation:`The active test in ON controls permit matches. The LEFT JOIN preserves all routes. IDs 1 and 3 each match one permit, and the other three routes each get a row with NULL permit columns. COUNT(*) counts all five rows, while COUNT(p.id) counts the two matched IDs. The result is (5, 2).`,code:`-- Input data (SQLite)
-- CREATE TABLE routes(id INTEGER, active INTEGER);
-- INSERT INTO routes VALUES(1,1);
-- INSERT INTO routes VALUES(2,0);
-- INSERT INTO routes VALUES(3,1);
-- INSERT INTO routes VALUES(4,0);
-- INSERT INTO routes VALUES(5,0);
-- CREATE TABLE permits(id INTEGER, route_id INTEGER);
-- INSERT INTO permits VALUES(1,1);
-- INSERT INTO permits VALUES(2,2);
-- INSERT INTO permits VALUES(3,3);
-- INSERT INTO permits VALUES(4,4);
-- INSERT INTO permits VALUES(5,4);
SELECT COUNT(*), COUNT(p.id)
FROM routes AS r
LEFT JOIN permits AS p
ON p.route_id = r.id AND r.active = 1;`,choice_feedback:{"(2, 2)":`Can a test on the left table in ON remove a route from this LEFT JOIN?`,"(6, 5)":`Does the test on the left table affect which permits can match?`,"(5, 5)":`Does COUNT(p.id) use the original permits table or the rows produced by the join?`}},"sql-window-12@v1":{title:`Team inspection scores`,prompt:`Select all expressions that keep every record with one of the two highest distinct scores on its team, yielding IDs [1, 2, 3, 5, 6].`,hints:[`Group equal scores within each team and mark where the score changes.`,`For each expression, compare the position assigned to team A's 6 with the outer filter.`],explanation:`Team A has scores of 9, 6 and 4. DENSE_RANK assigns 1 to both 9s and 2 to the 6, keeping IDs 1, 2 and 3. Both B scores qualify too. RANK skips to 3 for the 6, and ROW_NUMBER uses both places for the 9s. Ranking across teams keeps only scores 9 and 8. Adding id to the window order breaks the tie even with DENSE_RANK.`,code:`-- Input data (SQLite)
-- CREATE TABLE checks(id INTEGER, team TEXT, score INTEGER);
-- INSERT INTO checks VALUES(1,'A',9);
-- INSERT INTO checks VALUES(2,'A',9);
-- INSERT INTO checks VALUES(3,'A',6);
-- INSERT INTO checks VALUES(4,'A',4);
-- INSERT INTO checks VALUES(5,'B',8);
-- INSERT INTO checks VALUES(6,'B',7);
WITH r AS (
  SELECT id,
    ____ AS pos
  FROM checks
)
SELECT id FROM r
WHERE pos <= 2
ORDER BY id;`,option_explanations:[`Both 9s rank first and the 6 ranks second in A. Both B scores qualify, giving [1, 2, 3, 5, 6].`,`RANK skips a place after the tie. The 6 ranks third, leaving [1, 2, 5, 6].`,`The two 9s get separate row numbers, so the 6 is third and id 3 drops out.`,`Across both teams, only scores of 9 and 8 qualify, leaving [1, 2, 5].`,`The unique id breaks the tie, pushing the 6 into third place and excluding id 3.`]},"sql-window-13@v1":{title:`Shipment totals`,prompt:`Which row does the query return? Read the columns from left to right.`,hints:[`How many rows does r contain, and what value does each row carry?`,`Count the appearances of each team total before applying the outer aggregates.`],explanation:`The window keeps all five rows. Team A's total of 6 appears three times and team B's total of 9 appears twice. The outer SUM adds 6 + 6 + 6 + 9 + 9 to get 36, and COUNT(*) gives 5. A GROUP BY on team would have produced just one row per team.`,code:`-- Input data (SQLite)
-- CREATE TABLE loads(id INTEGER, team TEXT, qty INTEGER);
-- INSERT INTO loads VALUES(1,'A',2);
-- INSERT INTO loads VALUES(2,'A',3);
-- INSERT INTO loads VALUES(3,'A',1);
-- INSERT INTO loads VALUES(4,'B',4);
-- INSERT INTO loads VALUES(5,'B',5);
WITH r AS (
  SELECT SUM(qty) OVER (
    PARTITION BY team
  ) AS team_qty
  FROM loads
)
SELECT SUM(team_qty), COUNT(*) FROM r;`,choice_feedback:{"(15, 2)":`Does a windowed SUM collapse the rows for each team like GROUP BY?`,"(15, 5)":`Does the outer SUM automatically count repeated team totals just once?`,"(75, 5)":`Which rows contribute to each total when PARTITION BY is present?`}},"sql-change-12@v1":{title:`Checking inventory`,prompt:`The statements run on the same connection. Which row does the final query return?`,hints:[`Write down the quantities after the update and check the scope of the final SELECT.`,`Think about the difference between reading a change, committing it and rolling it back.`],explanation:`IDs 1 and 2 now hold 4 and 6. The same connection can read uncommitted changes. The final SELECT has no WHERE, so it sums 4 + 6 + 4 + 5 + 6 = 25 across all five rows. UPDATE leaves the row count unchanged. COMMIT would make the changes permanent and ROLLBACK would undo them.`,code:`-- Input data (SQLite)
-- CREATE TABLE inventory(id INTEGER PRIMARY KEY, qty INTEGER);
-- INSERT INTO inventory VALUES(1,2);
-- INSERT INTO inventory VALUES(2,3);
-- INSERT INTO inventory VALUES(3,4);
-- INSERT INTO inventory VALUES(4,5);
-- INSERT INTO inventory VALUES(5,6);
BEGIN;
UPDATE inventory
SET qty = qty * 2
WHERE id <= 2;
SELECT SUM(qty), COUNT(*)
FROM inventory;`,choice_feedback:{"(20, 5)":`Does the connection that ran UPDATE have to commit before it can see the new values?`,"(40, 5)":`Which IDs satisfy the UPDATE condition?`,"(10, 2)":`Does the SELECT inherit the filter from the preceding UPDATE?`}},"sql-change-13@v1":{title:`Updating a product record`,prompt:`Keep the existing id for SKU 'seal' and replace its quantity with the incoming amount. Select all clauses that give (2, 4).`,hints:[`Identify the column that triggers a conflict and the columns each SET clause changes.`,`Write the stored and incoming rows side by side. Apply only the assignments in each clause.`],explanation:`ID 6 is new, but 'seal' conflicts with the UNIQUE constraint on sku. The update targets the existing row. Setting only qty to excluded.qty keeps id 2 and stores the incoming 4. Assigning excluded.id changes the id to 6, adding quantities gives 13, and DO NOTHING leaves 9.`,code:`-- Input data (SQLite)
-- CREATE TABLE products(id INTEGER PRIMARY KEY, sku TEXT UNIQUE, qty INTEGER);
-- INSERT INTO products VALUES(1,'cart',3);
-- INSERT INTO products VALUES(2,'seal',9);
-- INSERT INTO products VALUES(3,'tray',2);
-- INSERT INTO products VALUES(4,'rack',5);
-- INSERT INTO products VALUES(5,'roll',7);
INSERT INTO products(id, sku, qty)
VALUES(6, 'seal', 4)
ON CONFLICT(sku)
____;
SELECT id, qty FROM products
WHERE sku = 'seal';`,option_explanations:[`The incoming id replaces 2 with 6, giving (6, 4).`,`The conflict leaves the existing row untouched, giving (2, 9).`,`Adding the incoming 4 to the stored 9 gives (2, 13).`,`Only qty changes to the incoming 4, so the existing id stays 2 and the result is (2, 4).`]},"sql-func-13@v1":{title:`Reading a printed tag`,prompt:`Which row does the query return, in column order? Spaces inside quotes count as part of the value.`,hints:[`Distinguish the original text, the trimmed text and NULL.`,`Trace each expression separately, checking the first argument of each COALESCE.`],explanation:`The tag at id 2 contains two spaces. COALESCE keeps that string. TRIM in the second expression produces '', which is also a non-NULL value, so 'NA' is never used. The empty string has length 0. Each expression reads the original column independently, giving ('  ', '', 0).`,code:`-- Input data (SQLite)
-- CREATE TABLE labels(id INTEGER, tag TEXT);
-- INSERT INTO labels VALUES(1,'cart');
-- INSERT INTO labels VALUES(2,'  ');
-- INSERT INTO labels VALUES(3,NULL);
-- INSERT INTO labels VALUES(4,'seal');
-- INSERT INTO labels VALUES(5,'rack');
SELECT COALESCE(tag, 'NA'),
  COALESCE(TRIM(tag), 'NA'),
  LENGTH(COALESCE(TRIM(tag), 'NA'))
FROM labels
WHERE id = 2;`,choices:[`('NA', 'NA', 2)`,`('  ', 'NA', 2)`,`('', '', 0)`,`('  ', '', 0)`],answer:`('  ', '', 0)`,choice_feedback:{"('대체', '대체', 2)":`Does COALESCE treat a string of spaces as NULL?`,"('  ', '대체', 2)":`Does COALESCE skip an empty string after trimming?`,"('', '', 0)":`Can TRIM in one expression change the column read by another?`}},"sql-func-14@v1":{title:`Counting service locations`,prompt:`Select all expressions that count 3 distinct locations. Ignore leading and trailing spaces and differences in letter case. Keep internal spaces significant.`,hints:[`Group the rows that represent the same location under these rules.`,`Write down the values each expression passes to COUNT and check how it treats duplicates.`],explanation:`Trimming and standardizing case leaves M1, N2 and P 3. Either uppercase or lowercase gives three distinct values. Without DISTINCT, COUNT includes all six non-NULL values. The raw text has six distinct forms, and uppercasing alone leaves five because the outer spaces remain. TRIM preserves internal spaces.`,code:`-- Input data (SQLite)
-- CREATE TABLE contacts(id INTEGER, code TEXT);
-- INSERT INTO contacts VALUES(1,' m1 ');
-- INSERT INTO contacts VALUES(2,'M1');
-- INSERT INTO contacts VALUES(3,'n2');
-- INSERT INTO contacts VALUES(4,' N2 ');
-- INSERT INTO contacts VALUES(5,'p 3');
-- INSERT INTO contacts VALUES(6,'P 3');
SELECT
  ____ AS sites
FROM contacts
WHERE id >= 1;`,option_explanations:[`Comparing the original strings keeps all six distinct forms.`,`Trimming and uppercasing leaves three distinct codes, 'M1', 'N2' and 'P 3'.`,`COUNT includes all six non-NULL rows, even when their normalized codes match.`,`Lowercase gives the same count of three, with 'm1', 'n2' and 'p 3'.`,`Outer spaces still distinguish ' M1 ' from 'M1' and ' N2 ' from 'N2', leaving five codes.`]},"sql-agg-01@v1":{title:`Job duration report`,prompt:`Each source row represents one job, and minutes has no NULL values. Select all expressions that give the average time per job across all jobs, 6.0.`,hints:[`What does one row in stats represent?`,`Which columns let you recover the total minutes and the total number of jobs?`],explanation:`A has 6 minutes across 2 jobs, and B has 24 across 3. The overall average is 30 / 5 = 6.0. Averaging the team means of 3 and 8 gives each team equal weight despite their different job counts, producing 5.5. Adding those means gives 11.0, and dividing total minutes by the team count gives 15.0. Either operand can be converted to real before division.`,code:`-- Input data (SQLite)
-- CREATE TABLE jobs(id INTEGER, team TEXT, minutes INTEGER);
-- INSERT INTO jobs VALUES(1,'A',2);
-- INSERT INTO jobs VALUES(2,'A',4);
-- INSERT INTO jobs VALUES(3,'B',6);
-- INSERT INTO jobs VALUES(4,'B',8);
-- INSERT INTO jobs VALUES(5,'B',10);
WITH stats AS (
  SELECT team, SUM(minutes) AS total,
    COUNT(*) AS n
  FROM jobs GROUP BY team
)
SELECT ____ FROM stats;`,option_explanations:[`Both teams get equal weight, so the average of 3.0 and 8.0 is 5.5.`,`The totals give 30 minutes and 5 jobs. Multiplying by 1.0 before division gives 6.0.`,`Adding the two team averages gives 11.0.`,`COUNT(*) counts two team rows in stats, giving 30.0 / 2 = 15.0.`,`The denominator becomes 5.0 before division, giving 30 / 5.0 = 6.0.`]},"sql-join-06@v1":{title:`Reconciling shipment lists`,prompt:`Select all expressions that list each shipment id found in either table exactly once, giving [1, 2, 3, 4, 5, 6, 7].`,hints:[`Separate shipments found only in plans, in both tables and only in receipts.`,`Write both id values for each joined row, including NULLs. Which value does each expression pick?`],explanation:`IDs 3, 4 and 5 match. IDs 1 and 2 have NULL on the right, and IDs 6 and 7 have NULL on the left. COALESCE and both CASE expressions pick an available id. FULL OUTER JOIN preserves unmatched rows, but selecting a single side leaves NULL where that side has no match.`,code:`-- Input data (SQLite)
-- CREATE TABLE plans(id INTEGER PRIMARY KEY);
-- INSERT INTO plans VALUES(1);
-- INSERT INTO plans VALUES(2);
-- INSERT INTO plans VALUES(3);
-- INSERT INTO plans VALUES(4);
-- INSERT INTO plans VALUES(5);
-- CREATE TABLE receipts(id INTEGER PRIMARY KEY);
-- INSERT INTO receipts VALUES(3);
-- INSERT INTO receipts VALUES(4);
-- INSERT INTO receipts VALUES(5);
-- INSERT INTO receipts VALUES(6);
-- INSERT INTO receipts VALUES(7);
SELECT
  ____ AS shipment
FROM plans AS a
FULL OUTER JOIN receipts AS b
  ON a.id = b.id
ORDER BY shipment;`,option_explanations:[`COALESCE uses b.id for 6 and 7 and a.id elsewhere, keeping all seven IDs.`,`IDs 6 and 7 lack a.id, so sorting gives [NULL, NULL, 1, 2, 3, 4, 5].`,`CASE takes b.id for 6 and 7 and a.id for the other rows, keeping IDs 1 through 7.`,`IDs 1 and 2 lack b.id, so sorting gives [NULL, NULL, 3, 4, 5, 6, 7].`,`CASE takes a.id for 1 and 2 and b.id for the other rows, keeping IDs 1 through 7.`]},"sql-window-14@v1":{title:`The next receipt`,prompt:`Which list does the query return, in order?`,hints:[`Sketch the rows produced by the inner query and the rows left after the outer filter.`,`Separate the window order from the display order. Can a hidden row still supply a neighbor's value?`],explanation:`The inner query assigns next_qty values of [2, 9, 4, 7, NULL] in id order. The outer filter removes only id 2, and the final sort shows IDs 5, 4, 3 and 1. The result is [NULL, 7, 4, 2]. ID 1 still has the quantity from id 2.`,code:`-- Input data (SQLite)
-- CREATE TABLE receipts(id INTEGER, qty INTEGER);
-- INSERT INTO receipts VALUES(1,6);
-- INSERT INTO receipts VALUES(2,2);
-- INSERT INTO receipts VALUES(3,9);
-- INSERT INTO receipts VALUES(4,4);
-- INSERT INTO receipts VALUES(5,7);
WITH neighbor AS (
  SELECT id, qty,
    LEAD(qty) OVER (ORDER BY id) AS next_qty
  FROM receipts
)
SELECT next_qty FROM neighbor
WHERE qty >= 4
ORDER BY id DESC;`,choice_feedback:{"[4, 9, 2, NULL]":`Does LEAD look forward or backward in its window order?`,"[0, 7, 4, 2]":`What does LEAD return for a missing row when no default is given?`,"[NULL, 7, 4, 9]":`At what stage does the outer WHERE remove rows relative to the window calculation?`}},"sql-change-14@v1":{title:`Crates after disposal`,prompt:`Run the statements in order. What does the final SELECT return?`,hints:[`Mark the rows where the deletion condition is true and sketch the remaining table.`,`Compare counting rows with counting values in a particular column.`],explanation:`Only id 3 has a negative quantity. The comparison with NULL is unknown, and zero is outside the specified range. COUNT(*) includes all four remaining rows. COUNT(qty) skips the one NULL, giving (4, 3).`,code:`-- Input data (SQLite)
-- CREATE TABLE crates(id INTEGER, qty INTEGER);
-- INSERT INTO crates VALUES(1,NULL);
-- INSERT INTO crates VALUES(2,0);
-- INSERT INTO crates VALUES(3,-2);
-- INSERT INTO crates VALUES(4,3);
-- INSERT INTO crates VALUES(5,1);
DELETE FROM crates WHERE qty < 0;
SELECT COUNT(*), COUNT(qty) FROM crates;`,choice_feedback:{"(3, 3)":`Does comparing NULL with zero make the deletion condition true?`,"(4, 4)":`Does COUNT(qty) include a row whose quantity is NULL?`,"(3, 2)":`Is zero within the range defined by qty < 0?`}},"sql-func-15@v1":{title:`A shift over New Year`,prompt:`What does the query return?`,hints:[`Write out the two strings passed to julianday.`,`Does the result of date include a time? Check the interval between the endpoints and its units.`],explanation:`Adding two days gives the date '2037-01-02'. With no time component, julianday reads this as midnight. The start is noon on December 31, so the difference is 36 hours, or 1.5 days. The result is ('2037-01-02', 1.5).`,code:`-- Input data (SQLite)
-- CREATE TABLE shifts(id INTEGER, at TEXT);
-- INSERT INTO shifts VALUES(1,'2036-12-31 12:00');
-- INSERT INTO shifts VALUES(2,'2036-12-30 06:00');
-- INSERT INTO shifts VALUES(3,'2037-01-01 08:00');
-- INSERT INTO shifts VALUES(4,'2037-01-02 14:00');
-- INSERT INTO shifts VALUES(5,'2037-01-03 10:00');
SELECT date(at, '+2 days'),
  julianday(date(at, '+2 days')) - julianday(at)
FROM shifts WHERE id = 1;`,choice_feedback:{"('2037-01-02', 2.0)":`Does date preserve the original noon timestamp?`,"('2037-01-02', 36.0)":`Which unit does a difference between Julian day numbers use?`,"('2037-01-02', -1.5)":`Which endpoint is being subtracted from which?`}},"sql-change-15@v1":{title:`Two stock adjustments`,prompt:`Run the statements in order. What does the final SELECT return?`,hints:[`Sketch the table after the first statement, then apply the next one.`,`Which quantities does the second WHERE see? Track the row that reaches exactly 4.`],explanation:`After the first UPDATE the quantities are [4, 4, 5, 7, 3]. The second tests those values and doubles IDs 1 through 4, giving [8, 8, 10, 14, 3]. A row can qualify for both updates.`,code:`-- Input data (SQLite)
-- CREATE TABLE bins(id INTEGER, qty INTEGER);
-- INSERT INTO bins VALUES(1,1);
-- INSERT INTO bins VALUES(2,4);
-- INSERT INTO bins VALUES(3,2);
-- INSERT INTO bins VALUES(4,7);
-- INSERT INTO bins VALUES(5,0);
UPDATE bins SET qty = qty + 3 WHERE qty < 4;
UPDATE bins SET qty = qty * 2 WHERE qty >= 4;
SELECT qty FROM bins ORDER BY id;`,choice_feedback:{"[4, 8, 5, 14, 3]":`Does the second WHERE test quantities from before the first change?`,"[4, 4, 5, 7, 3]":`Can the same row qualify for two successive updates?`,"[8, 14, 10, 20, 3]":`Which rows meet the first UPDATE's WHERE condition?`}},"sql-window-15@v1":{title:`Second place on each team`,prompt:`Select all expressions that produce [2, 5]. Start each option with the data shown.`,hints:[`Look at the two tied scores and compare their IDs with the target list.`,`Write the positions assigned within each team. Check how each expression orders equal scores.`],explanation:`Numbering rows by descending score and then ascending id puts id 2 second in C and id 5 second in D. RANK leaves a gap after C's tie, while DENSE_RANK puts id 3 second. Reversing id puts id 1 second. Adding team last has no effect within a team.`,code:`-- Input data (SQLite)
-- CREATE TABLE checks(id INTEGER, team TEXT, score INTEGER);
-- INSERT INTO checks VALUES(1,'C',9);
-- INSERT INTO checks VALUES(2,'C',9);
-- INSERT INTO checks VALUES(3,'C',3);
-- INSERT INTO checks VALUES(4,'D',8);
-- INSERT INTO checks VALUES(5,'D',4);
WITH ranked AS (
  SELECT id, ____ AS pos
  FROM checks
)
SELECT id FROM ranked
WHERE pos = 2
ORDER BY id;`,option_explanations:[`Both 9s in C rank first, so no one ranks second in C. Only id 5 qualifies.`,`Ascending id puts id 2 second in C, and id 5 is second in D.`,`The score of 3 ranks second in C, giving [3, 5].`,`Descending id places id 1 second among the tied scores, giving [1, 5].`,`The team value is constant within each partition, so the last sort key leaves [2, 5] unchanged.`]},"sql-window-16@v1":{title:`Totals on shared deadlines`,prompt:`Select all expressions that produce [13, 8, 13, 15, 8]. Start each option with the data shown.`,hints:[`Mark rows with the same day and find the total through the end of each day.`,`Separate the order in OVER from the final display order. How far does each frame extend when days tie?`],explanation:`The cumulative totals through days 1, 2 and 3 are 8, 13 and 15. With day as the only sort key, the default RANGE frame includes all rows tied on day. Displaying the results by id preserves those totals. A row-by-row sum splits the ties, while partitioning by day leaves out earlier days.`,code:`-- Input data (SQLite)
-- CREATE TABLE flows(id INTEGER, day INTEGER, qty INTEGER);
-- INSERT INTO flows VALUES(1,2,4);
-- INSERT INTO flows VALUES(2,1,3);
-- INSERT INTO flows VALUES(3,2,1);
-- INSERT INTO flows VALUES(4,3,2);
-- INSERT INTO flows VALUES(5,1,5);
SELECT SUM(qty) OVER (
  ____
) AS running
FROM flows
ORDER BY id;`,option_explanations:[`Processing tied days one row at a time gives [12, 3, 13, 15, 8] in id order.`,`The default frame includes all rows on the current day, giving totals of 8, 13 and 15 by day.`,`Each day starts a separate sum, giving [5, 8, 5, 2, 8].`,`The explicit RANGE includes earlier days and every row tied on the current day.`,`Accumulating by id gives [4, 7, 8, 10, 15].`]},"sql-func-16@v1":{title:`Comparing location labels`,prompt:`Select all expressions that produce [1, 2]. Start each option with the data shown.`,hints:[`Mark outer spaces separately from spaces inside each label.`,`Compare the spacing and letter case after each function with the text on the other side of the equals sign.`],explanation:`IDs 1 and 2 match after trimming and changing case. TRIM preserves the two internal spaces at id 3, and id 5 has none. A comparison with NULL is unknown. Switching the order of TRIM and UPPER works here, as does using LOWER with a lowercase target.`,code:`-- Input data (SQLite)
-- CREATE TABLE contacts(id INTEGER, zone TEXT);
-- INSERT INTO contacts VALUES(1,' d north ');
-- INSERT INTO contacts VALUES(2,'D NORTH');
-- INSERT INTO contacts VALUES(3,' D  NORTH ');
-- INSERT INTO contacts VALUES(4,NULL);
-- INSERT INTO contacts VALUES(5,'DNORTH');
SELECT id FROM contacts
WHERE ____
ORDER BY id;`,option_explanations:[`The spaces around the first label remain, so only id 2 matches.`,`Both IDs 1 and 2 become 'D NORTH' with one internal space.`,`Only id 5 matches 'DNORTH' with no internal space.`,`Uppercasing first and then trimming also gives 'D NORTH' for IDs 1 and 2.`,`The lowercase target matches both normalized labels at IDs 1 and 2.`]},"sql-change-16@v1":{title:`Revised stock figures`,prompt:`Select all expressions that produce [6, 0, 2, 5, 3, 4]. Start each option with the data shown.`,hints:[`Separate conflicting rows from new ones. Write down the stored and incoming values.`,`Trace the missing quantity and the actual zero independently.`],explanation:`The incoming NULL for id 1 should leave 6 in place, while the incoming zero for id 2 should replace 8. ID 6 is new and gets 4. COALESCE with the incoming value first and CASE testing that value for NULL both work. Prioritizing stored values keeps both unchanged, copying every incoming value loses the 6, and addition leaves 8 in place.`,code:`-- Input data (SQLite)
-- CREATE TABLE stock(id INTEGER PRIMARY KEY, qty INTEGER);
-- INSERT INTO stock VALUES(1,6);
-- INSERT INTO stock VALUES(2,8);
-- INSERT INTO stock VALUES(3,2);
-- INSERT INTO stock VALUES(4,5);
-- INSERT INTO stock VALUES(5,3);
INSERT INTO stock VALUES(1,NULL),(2,0),(6,4)
ON CONFLICT(id) DO UPDATE
SET qty = ____;
SELECT qty FROM stock ORDER BY id;`,option_explanations:[`The stored 6 and 8 both take priority over the incoming quantities.`,`The incoming NULL falls back to 6, but the incoming zero replaces 8.`,`Copying the incoming quantity unconditionally overwrites 6 with NULL.`,`CASE keeps 6 for the missing quantity and uses the incoming zero for id 2.`,`Adding zero to 8 leaves id 2 at 8.`]},"sql-change-17@v1":{title:`Recording a pass use`,prompt:`Each pass starts with 10 uses. The columns left_n and used_n track remaining and used visits. Select all SET assignments that record one more use of pass 2 and give (3, 7). Start each option with the data shown.`,hints:[`Write down the two initial values for pass 2. Identify the inputs to each right-hand expression.`,`When several assignments share one SQLite UPDATE, which version of the row does each expression read?`],explanation:`SQLite evaluates all right-hand expressions against the original row, here (4, 6). Options 2 and 5 subtract 1 and add 1 in either order. Option 4 computes 10 - (4 - 1) = 7. Option 1 uses 10 - 4 = 6, and option 3 uses 10 - 6 = 4. Assuming left-to-right updates would also give 8 in option 4. Check this behavior when switching databases, since MySQL single-table updates generally evaluate assignments left to right.`,code:`-- Input data (SQLite)
-- CREATE TABLE passes(id INTEGER, left_n INTEGER, used_n INTEGER);
-- INSERT INTO passes VALUES(1,7,3);
-- INSERT INTO passes VALUES(2,4,6);
-- INSERT INTO passes VALUES(3,9,1);
UPDATE passes
SET ____
WHERE id = 2;
SELECT left_n, used_n FROM passes
WHERE id = 2;`,option_explanations:[`The expression 10 - left_n reads 4, leaving used_n at 6 and giving (3, 6).`,`The original values give 4 - 1 = 3 and 6 + 1 = 7.`,`The expression 10 - used_n reads 6, leaving left_n at 4 and giving (4, 7).`,`Using the original 4 inside the parentheses gives 10 - (4 - 1) = 7, with 3 left.`,`Reversing the assignments still uses the original 4 and 6, giving (3, 7).`]},"sql-change-18@v1":{title:`A new menu price`,prompt:`Run the statements in order. What does the final SELECT return?`,hints:[`Write the stored and proposed pie rows side by side. Which one supplies each expression?`,`Compare excluded.won with the unqualified won and check when the SET expressions read them.`],explanation:`The pie conflicts with an existing item, while jam is inserted. For pie, excluded.won is the incoming 5000 and won is the stored 4500. Both SET expressions use values from before the update, so prev receives 4500 even though won is assigned first. The result is (5000, 4500).`,code:`-- Input data (SQLite)
-- CREATE TABLE menu(item TEXT UNIQUE, won INTEGER, prev INTEGER);
-- INSERT INTO menu VALUES('tea',3000,NULL);
-- INSERT INTO menu VALUES('pie',4500,4000);
-- INSERT INTO menu VALUES('bun',2000,1800);
INSERT INTO menu VALUES('pie',5000,NULL),
  ('jam',2500,NULL)
ON CONFLICT(item) DO UPDATE
SET won = excluded.won, prev = won;
SELECT won, prev FROM menu
WHERE item = 'pie';`,choice_feedback:{"(5000, 5000)":`Does prev read the result of an earlier assignment in the same SET clause?`,"(4500, 4500)":`Which pie row supplies excluded.won?`,"(5000, NULL)":`Does DO UPDATE replace the entire row with the incoming one?`}},"sql-window-17@v1":{title:`Weekly visit comparison`,prompt:`Which list does the query return, in order?`,hints:[`List the weeks in order and draw an arrow from each row to the row supplying its value.`,`What do the second and third arguments to LAG control? What happens when the third is omitted?`],explanation:`The second argument is the offset. LAG(n, 2) looks back two rows. Weeks 1 and 2 have no such row, and omitting the third argument gives NULL there. Weeks 3 through 5 take 5, 8 and 3 from weeks 1 through 3. The result is [NULL, NULL, 5, 8, 3]. LEAD would look ahead.`,code:`-- Input data (SQLite)
-- CREATE TABLE visits(wk INTEGER, n INTEGER);
-- INSERT INTO visits VALUES(1,5);
-- INSERT INTO visits VALUES(2,8);
-- INSERT INTO visits VALUES(3,3);
-- INSERT INTO visits VALUES(4,9);
-- INSERT INTO visits VALUES(5,6);
SELECT LAG(n, 2) OVER (
  ORDER BY wk) AS ago
FROM visits ORDER BY wk;`,choice_feedback:{"[2, 5, 8, 3, 9]":`Is the 2 an offset or a fallback value?`,"[0, 0, 5, 8, 3]":`What does LAG use for a missing row when no fallback is supplied?`,"[3, 9, 6, NULL, NULL]":`Which direction does LAG move in the specified order?`}},"sql-window-18@v1":{title:`Shipment status changes`,prompt:`The first record has no prior status and should be excluded. The query counts 3 status changes instead of 2. Which line is wrong as written?`,hints:[`List state and prev side by side for all five records. Which three rows get counted?`,`When is the third argument to LAG used? How does WHERE handle a <> comparison with NULL?`],explanation:`Line 10 supplies '' as the first prev, making 'In' <> '' true. Use LAG(state) OVER (ORDER BY no) on line 10 so the first prev is NULL. That comparison is unknown and WHERE excludes it, leaving only the changes to 'Pk' and 'Go'. Lines 14 and 15 already express the intended count and comparison. An extra filter could mask the problem, but the unwanted value comes from line 10.`,code:`-- Input data (SQLite)
-- CREATE TABLE steps(no INTEGER, state TEXT);
-- INSERT INTO steps VALUES(1,'In');
-- INSERT INTO steps VALUES(2,'Pk');
-- INSERT INTO steps VALUES(3,'Pk');
-- INSERT INTO steps VALUES(4,'Go');
-- INSERT INTO steps VALUES(5,'Go');
WITH s AS (
  SELECT state,
    LAG(state, 1, '') OVER (ORDER BY no)
    AS prev
  FROM steps
)
SELECT COUNT(*) FROM s
WHERE state <> prev;`,choice_feedback:{14:`Can COUNT(*) see rows rejected by WHERE because its condition is unknown?`,15:`What value is actually passed to <> as the first previous status?`}},"sql-join-07@v1":{title:`Stores without inspections`,prompt:`The query should return only stores with no inspection records, [2, 4]. It returns [2, 3, 4]. Which line is wrong as written?`,hints:[`Find the audit row for store 3 and write down both column values.`,`Compare the values added for an unmatched store with those already present in a matched audit row.`],explanation:`Stores 1 and 3 match audits. Stores 2 and 4 get NULLs in all audit columns. Store 3 already has a NULL memo, so line 11 includes it too. Use WHERE a.store_id IS NULL to test a column that must have a value for a match. The join on lines 9 and 10 correctly links store 3 to its record.`,code:`-- Input data (SQLite)
-- CREATE TABLE stores(id INTEGER);
-- INSERT INTO stores VALUES(1),(2);
-- INSERT INTO stores VALUES(3),(4);
-- CREATE TABLE audits(store_id INTEGER, memo TEXT);
-- INSERT INTO audits VALUES(1,'OK');
-- INSERT INTO audits VALUES(3,NULL);
SELECT s.id FROM stores s
LEFT JOIN audits a
  ON a.store_id = s.id
WHERE a.memo IS NULL
ORDER BY s.id;`,choice_feedback:{9:`Does a missing memo prevent a LEFT JOIN from matching an audit?`,10:`Which columns does the ON condition actually compare?`}},"sql-join-08@v1":{title:`Staff on the shift roster`,prompt:`Select all joins that show the name assigned to each day, giving ['bo', NULL, 'bo', 'ara']. Start each option with the data shown.`,hints:[`Compare the four shifts and three staff members with the target list. Which rows need to appear?`,`For each join, identify the table on the left and the table on the right. Which rows are preserved?`],explanation:`All four shifts must appear. Day 2 refers to staff id 4, which has no name in staff. RIGHT JOIN with shifts on the right and LEFT JOIN with shifts on the left both keep that day with a NULL name. An inner join drops it. FULL OUTER JOIN also includes chan, who has no shift. Preserving only staff includes chan and loses day 2.`,code:`-- Input data (SQLite)
-- CREATE TABLE staff(id INTEGER, name TEXT);
-- INSERT INTO staff VALUES(1,'ara');
-- INSERT INTO staff VALUES(2,'bo');
-- INSERT INTO staff VALUES(3,'chan');
-- CREATE TABLE shifts(day INTEGER, staff_id INTEGER);
-- INSERT INTO shifts VALUES(1,2);
-- INSERT INTO shifts VALUES(2,4);
-- INSERT INTO shifts VALUES(3,2);
-- INSERT INTO shifts VALUES(4,1);
SELECT s.name
FROM ____
ORDER BY h.day;`,option_explanations:[`The inner join drops day 2 because staff id 4 has no match.`,`The right table is shifts, so all four days appear with NULL for day 2.`,`The full join adds chan with a NULL day, producing a fifth row.`,`The left table is shifts, so all four days appear with NULL for day 2.`,`Preserving staff adds chan and drops the unmatched shift on day 2.`]},"sql-join-09@v1":{title:`Reconciling order and receipt codes`,prompt:`The plan table lists orders and recv lists receipts. What does the query return?`,hints:[`Write down p.code and r.code for each joined row. Mark any NULLs before applying WHERE.`,`Compare how the join handles codes found in one table and in both. Then apply the filter.`],explanation:`The full join pairs the two b2 entries in one row. The rows for a1 and c3 have NULL on the right, and d4 has NULL on the left. WHERE keeps only those three unmatched rows. COALESCE displays the available code, giving ['a1', 'c3', 'd4'].`,code:`-- Input data (SQLite)
-- CREATE TABLE plan(code TEXT);
-- INSERT INTO plan VALUES('a1'),('b2');
-- INSERT INTO plan VALUES('c3');
-- CREATE TABLE recv(code TEXT);
-- INSERT INTO recv VALUES('b2'),('d4');
SELECT COALESCE(p.code, r.code)
FROM plan p
FULL OUTER JOIN recv r
  ON r.code = p.code
WHERE p.code IS NULL OR r.code IS NULL
ORDER BY COALESCE(p.code, r.code);`,choice_feedback:{"['a1', 'c3']":`Does FULL OUTER JOIN preserve codes that appear only in recv?`,"['a1', 'b2', 'c3', 'd4']":`Can WHERE remove a matched row after a full join?`,"['a1', 'b2', 'b2', 'c3', 'd4']":`Does a matching pair of b2 entries produce two separate rows?`}},"sql-func-17@v1":{title:`Year and month of a trial`,prompt:`Which row does the query return? Read the columns from left to right.`,hints:[`Write down the date used by each column separately.`,`In what order are nested calls evaluated? Does one SELECT expression pass its result to the next?`],explanation:`The inner date call adds three days to March 29, crossing March 31 and reaching April 1. The format '%Y-%m' keeps only the year and month. The second expression still reads the original March 29 date, giving ('2026-04', '2026-03'). The first expression leaves the stored date unchanged.`,code:`-- Input data (SQLite)
-- CREATE TABLE trials(id INTEGER, start_day TEXT);
-- INSERT INTO trials VALUES(1,'2026-03-29');
-- INSERT INTO trials VALUES(2,'2026-04-02');
SELECT strftime('%Y-%m',
  date(start_day, '+3 days')),
  strftime('%Y-%m', start_day)
FROM trials WHERE id = 1;`,choice_feedback:{"('2026-03', '2026-03')":`What happens when the added days cross the end of March?`,"('2026-04-01', '2026-03-29')":`Which parts of the date appear in the format '%Y-%m'?`,"('2026-04', '2026-04')":`Does the first expression change the start_day read by the second?`}},"sql-func-18@v1":{title:`Largest box quantity`,prompt:`The box quantities are stored as TEXT. Select all expressions that return the largest quantity, 210. Start each option with the data shown.`,hints:[`Write down the four inputs to MAX for each expression. Which one sorts last?`,`Check how text is compared and when CAST or + 0 converts each value to a number.`],explanation:`As text, '6' sorts after '35', '210' and '52' because its first character is greater. Converting each value with CAST or + 0 before MAX lets it compare numbers and choose 210. Converting after MAX turns the text winner '6' into the number 6.`,code:`-- Input data (SQLite)
-- CREATE TABLE boxes(id INTEGER, qty TEXT);
-- INSERT INTO boxes VALUES(1,'6');
-- INSERT INTO boxes VALUES(2,'35');
-- INSERT INTO boxes VALUES(3,'210');
-- INSERT INTO boxes VALUES(4,'52');
SELECT ____ AS top_qty
FROM boxes;`,option_explanations:[`Each quantity becomes an integer before MAX compares it, so 210 wins.`,`Comparing the strings by their leading characters puts '6' last.`,`MAX has already picked '6' when CAST converts it to 6.`,`Adding zero converts the selected text '6' to the number 6.`,`Adding zero to every quantity first makes MAX compare numbers and return 210.`]},"sql-agg-02@v1":{title:`Large returns by shop`,prompt:`What does the query return?`,hints:[`Count the rows surviving WHERE. How many groups can they form?`,`Compare the number of output rows for grouped and ungrouped aggregates on empty input.`],explanation:`No row meets qty > 5, so there are no groups. GROUP BY returns one row per group, giving [] here. Without GROUP BY, the aggregate would return one row with COUNT(*) equal to 0. Neither shop has a surviving row from which to form a group.`,code:`-- Input data (SQLite)
-- CREATE TABLE refunds(shop TEXT, qty INTEGER);
-- INSERT INTO refunds VALUES('A',2);
-- INSERT INTO refunds VALUES('B',1);
-- INSERT INTO refunds VALUES('A',4);
SELECT COUNT(*) FROM refunds
WHERE qty > 5
GROUP BY shop;`,choice_feedback:{0:`Does a grouped count always produce one row when the input is empty?`,"[0, 0]":`Do shops retain groups after WHERE removes every row?`,NULL:`Do COUNT(*) and SUM behave the same way on empty input?`}},"sql-window-19@v1":{title:`Latest login per member`,prompt:`The query should list the id of each member's latest login in descending week order, [3, 2]. It returns [4, 1]. Which line is wrong as written?`,hints:[`List the logins by week for each member, assign n and mark the rows the outer query keeps.`,`Distinguish the order used to assign numbers from the order used to display the filtered rows.`],explanation:`Line 10 numbers each member's logins from the smallest wk up. Line 12 keeps the earliest login for kai (id 1) and mo (id 4). Line 13 sorts those two rows, giving [4, 1]. Use ORDER BY wk DESC on line 10 to give the latest login number 1 and return [3, 2]. The final sort cannot renumber rows. ROW_NUMBER and n = 1 already fit the goal.`,code:`-- Input data (SQLite)
-- CREATE TABLE logins(id INTEGER, member TEXT, wk INTEGER);
-- INSERT INTO logins VALUES(1,'kai',2);
-- INSERT INTO logins VALUES(2,'mo',5);
-- INSERT INTO logins VALUES(3,'kai',7);
-- INSERT INTO logins VALUES(4,'mo',3);
-- INSERT INTO logins VALUES(5,'kai',4);
SELECT id FROM (
  SELECT id, wk, ROW_NUMBER() OVER (
    PARTITION BY member ORDER BY wk)
    AS n FROM logins)
WHERE n = 1
ORDER BY wk DESC;`,choice_feedback:{9:`Can ROW_NUMBER assign 1 to the largest week if given a different order?`,12:`What determines which login has n = 1 for a member?`,13:`Does the final ORDER BY assign row numbers or arrange the selected rows?`}},"sql-join-10@v1":{title:`Pairing dock workers`,prompt:`Count each pair of different workers at the same dock once. Select all conditions that give 4. Start each option with the data shown.`,hints:[`List all possible a and b pairs for workers 1, 3 and 5 at dock E. Which pairs survive each test?`,`Check whether each comparison accepts equal IDs and whether reversing a pair changes the result.`],explanation:`The dock test alone gives 3 × 3 = 9 pairs at E and 2 × 2 = 4 at W. These include self-pairs and both orders of each distinct pair. A strict inequality in either direction keeps one order per distinct pair, giving 3 + 1 = 4. The <> test keeps both orders, and <= includes self-pairs.`,code:`-- Input data (SQLite)
-- CREATE TABLE crew(id INTEGER, dock TEXT);
-- INSERT INTO crew VALUES(1,'E');
-- INSERT INTO crew VALUES(2,'W');
-- INSERT INTO crew VALUES(3,'E');
-- INSERT INTO crew VALUES(4,'W');
-- INSERT INTO crew VALUES(5,'E');
SELECT COUNT(*) FROM crew a
JOIN crew b ON a.dock = b.dock
  AND ____;`,option_explanations:[`Excluding self-pairs still leaves both orders of each pair, for a total of 8.`,`Repeating the dock test keeps all 9 + 4 = 13 pairs.`,`Requiring the smaller id on the left keeps three pairs at E and one at W.`,`Allowing equal IDs adds five self-pairs to the four distinct pairs, giving 9.`,`Requiring the smaller id on the right also keeps exactly four pairs.`]},"sql-func-19@v1":{title:`Looking up part codes`,prompt:`Which list does the query return, in order?`,hints:[`Write both operands as SQLite will compare them. Mark each code as equal or different.`,`How does the column's TEXT affinity affect a comparison with a numeric literal?`],explanation:`SQLite applies the TEXT affinity of code to 42, comparing each string with '42'. Leading zeros distinguish '042' and '0042' from '42', and '420' differs too. Only id 2 is equal, leaving [1, 3, 4]. For a numeric comparison, convert the column first with CAST(code AS INTEGER) or code + 0.`,code:`-- Input data (SQLite)
-- CREATE TABLE parts(id INTEGER, code TEXT);
-- INSERT INTO parts VALUES(1,'042');
-- INSERT INTO parts VALUES(2,'42');
-- INSERT INTO parts VALUES(3,'420');
-- INSERT INTO parts VALUES(4,'0042');
SELECT id FROM parts
WHERE code <> 42
ORDER BY id;`,choice_feedback:{"[3]":`Does comparing a TEXT column with 42 automatically strip leading zeros from its codes?`,"[1, 2, 3, 4]":`Are values of different types always unequal in SQLite?`,"[]":`Does comparing text with a numeric literal behave like a comparison with NULL?`}},"sql-change-19@v1":{title:`Deliveries by storage slot`,prompt:`Run the statements in order. What does the final SELECT return?`,hints:[`For each incoming slot, decide whether to insert a row or update an existing one.`,`How does UNIQUE treat NULLs? Compare the sources of qty and excluded.qty in DO UPDATE.`],explanation:`B7 conflicts, so the existing 4 and incoming 3 add up to 7. SQLite treats NULLs as distinct for UNIQUE constraints. The new (NULL, 5) row is inserted alongside the existing (NULL, 2) row. Sorting the quantities gives [2, 5, 7].`,code:`-- Input data (SQLite)
-- CREATE TABLE bins(slot TEXT UNIQUE, qty INTEGER);
-- INSERT INTO bins VALUES('B7',4);
-- INSERT INTO bins VALUES(NULL,2);
INSERT INTO bins VALUES('B7',3),(NULL,5)
ON CONFLICT(slot)
DO UPDATE SET qty = qty + excluded.qty;
SELECT qty FROM bins ORDER BY qty;`,choice_feedback:{"[7, 7]":`Do two NULL slots trigger the same conflict as two B7 slots?`,"[2, 7]":`Does UNIQUE allow only one row with a NULL slot?`,"[2, 5, 6]":`Do qty and excluded.qty both refer to the incoming amount?`}},"sql-window-20@v1":{title:`Numbering orders`,prompt:`Which list does the query return, in order?`,hints:[`Arrange the five orders by day and mark the end of each row's counting range.`,`Separate the window order from the final sort. What happens at ties in the window order?`],explanation:`The default frame counts from the start through all rows with the current day. IDs 2 and 5 on day 1 both get 2. IDs 1 and 3 on day 2 get 4, and id 4 on day 3 gets 5. In id order the list is [4, 2, 4, 5, 2]. Adding id to the window order would break the ties for unique sequence numbers.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, day INTEGER);
-- INSERT INTO orders VALUES(1,2);
-- INSERT INTO orders VALUES(2,1);
-- INSERT INTO orders VALUES(3,2);
-- INSERT INTO orders VALUES(4,3);
-- INSERT INTO orders VALUES(5,1);
SELECT COUNT(*) OVER (ORDER BY day)
  AS seq FROM orders ORDER BY id;`,choice_feedback:{"[3, 1, 4, 5, 2]":`Does the default frame advance one row at a time when days tie?`,"[3, 1, 3, 5, 1]":`Does COUNT assign the first position of a tied group like RANK?`,"[5, 5, 5, 5, 5]":`How does ORDER BY inside OVER affect the rows counted?`}},"sql-join-11@v1":{title:`Staff visits by shop`,prompt:`List all shops by id, showing the visiting staff member's name or NULL for a shop with no visits. The query returns ['Jo', 'Bo'] instead of ['Jo', NULL, 'Bo']. Which line causes this?`,hints:[`Track the three shops and their column values after each join.`,`Compare how LEFT JOIN and JOIN handle unmatched rows. What happens when one side of = is NULL?`],explanation:`Lines 12 and 13 preserve shop 2 with NULL in v.staff_id. On line 14, t.id = v.staff_id cannot be true for that row, so the inner join drops it. Change line 14 to LEFT JOIN staff t ON t.id = v.staff_id to get ['Jo', NULL, 'Bo']. Selecting the name and swapping the sides of the equality on line 13 do not affect row retention.`,code:`-- Input data (SQLite)
-- CREATE TABLE shops(id INTEGER);
-- INSERT INTO shops VALUES(1),(2);
-- INSERT INTO shops VALUES(3);
-- CREATE TABLE visits(shop_id INTEGER, staff_id INTEGER);
-- INSERT INTO visits VALUES(1,7);
-- INSERT INTO visits VALUES(3,8);
-- CREATE TABLE staff(id INTEGER, name TEXT);
-- INSERT INTO staff VALUES(7,'Jo');
-- INSERT INTO staff VALUES(8,'Bo');
SELECT t.name FROM shops s
LEFT JOIN visits v
  ON v.shop_id = s.id
JOIN staff t ON t.id = v.staff_id
ORDER BY s.id;`,choice_feedback:{11:`Does selecting just the name remove rows with a NULL name?`,12:`What happens to a shop with no visits in the first LEFT JOIN?`,13:`Does the order of the operands in the equality determine which table is preserved?`}},"sql-change-20@v1":{title:`Updating membership grades`,prompt:`Run the statements in order. What does the final SELECT return?`,hints:[`Determine how many rows the UPDATE affects, then evaluate CASE for each member.`,`Check the scope of an UPDATE without WHERE and the result of a CASE with no matching WHEN or ELSE.`],explanation:`Without WHERE, UPDATE assigns the CASE result to all four members. The first true WHEN wins, so 92 gets 'A' and 88 gets 'B'. Neither 75 nor 60 matches, and without ELSE both get NULL. The result is ['A', NULL, 'B', NULL]. To retain unmatched grades, use ELSE grade or restrict the update with WHERE.`,code:`-- Input data (SQLite)
-- CREATE TABLE members(id INTEGER, pt INTEGER, grade TEXT);
-- INSERT INTO members VALUES(1,92,'B');
-- INSERT INTO members VALUES(2,75,'B');
-- INSERT INTO members VALUES(3,88,'C');
-- INSERT INTO members VALUES(4,60,'C');
UPDATE members SET grade = CASE
  WHEN pt >= 90 THEN 'A'
  WHEN pt >= 80 THEN 'B' END;
SELECT grade FROM members ORDER BY id;`,choice_feedback:{"['A', 'B', 'B', 'C']":`Does an unmatched CASE cause UPDATE to skip the row?`,"['A', '', 'B', '']":`Is an empty string the default result when no WHEN matches?`,"['B', NULL, 'B', NULL]":`When more than one condition is true, which WHEN supplies the value?`}},"sql-change-21@v1":{title:`Adding tags in bulk`,prompt:`Keep the current n for 'red' and add 'sky'. Select all statements that make the final query return 7. Start each option with the data shown.`,hints:[`Identify any conflicts for 'red' and 'sky' in each statement.`,`Compare how a plain insert, OR IGNORE, DO NOTHING and DO UPDATE handle each incoming row.`],explanation:`The UNIQUE constraint catches 'red', while 'sky' is new. Options 1 and 3 skip the duplicate and add 'sky', giving 4 + 1 + 2 = 7. Option 4 inserts only 'sky', so its update clause never runs. Option 2 raises a uniqueness error. Option 5 replaces 4 with 9, giving 12. INSERT OR IGNORE is SQLite syntax. Other databases may use ON CONFLICT DO NOTHING.`,code:`-- Input data (SQLite)
-- CREATE TABLE tags(code TEXT UNIQUE, n INTEGER);
-- INSERT INTO tags VALUES('red',4);
-- INSERT INTO tags VALUES('tan',1);
____;
SELECT SUM(n) FROM tags;`,option_explanations:[`OR IGNORE skips the duplicate 'red' and adds 'sky', giving 7.`,`The duplicate 'red' violates the UNIQUE constraint and the statement fails.`,`DO NOTHING skips the conflicting row, leaving 4 + 1 + 2 = 7.`,`Only 'sky' is proposed. It has no conflict, so it adds 2 to the original 5.`,`The incoming 9 replaces 4 for 'red', giving 9 + 1 + 2 = 12.`]},"sql-where-03@v1":{title:`Searching country codes`,prompt:`Find codes starting with 'kr' regardless of letter case. Select all conditions that return [1, 2, 4]. Start each option with the data shown.`,hints:[`Check the first two characters and count the characters after the hyphen in each code.`,`How many characters can % and _ match? How does SQLite's default LIKE handle ASCII letter case?`],explanation:`With LIKE, % matches zero or more characters and _ matches exactly one. By default SQLite ignores ASCII case in LIKE, so 'kr%' and 'Kr%' both match 'KR-07', 'kr-15' and 'Kr-3'. Equality treats % literally. 'KR-__' requires two characters after the hyphen, and '%kr%' also admits 'xkr-1'.`,code:`-- Input data (SQLite)
-- CREATE TABLE gifts(id INTEGER, code TEXT);
-- INSERT INTO gifts VALUES(1,'KR-07');
-- INSERT INTO gifts VALUES(2,'kr-15');
-- INSERT INTO gifts VALUES(3,'JP-07');
-- INSERT INTO gifts VALUES(4,'Kr-3');
-- INSERT INTO gifts VALUES(5,'xkr-1');
SELECT id FROM gifts
WHERE ____
ORDER BY id;`,option_explanations:[`Equality looks for the literal string 'kr%', which is absent.`,`The prefix matches all three case variants at IDs 1, 2 and 4.`,`Two underscores require exactly two characters after the hyphen, leaving IDs 1 and 2.`,`The leading % also allows the x in 'xkr-1', adding id 5.`,`The mixed-case prefix matches the same three IDs under SQLite's default LIKE behavior.`]},"sql-func-20@v1":{title:`Checking late returns`,prompt:`A loan is late only if the return date in back is after due. Any time on the due date is on time. Select all conditions that return [2, 4]. Start each option with the data shown.`,hints:[`Compare id 1, returned that evening, with id 2, returned the next morning.`,`Check how each expression handles time, including text comparisons, date functions and direct subtraction.`],explanation:`As text, '2026-06-12 19:40' sorts after its shorter prefix '2026-06-12', so back > due includes id 1. Taking date(back) or comparing against the next date keeps IDs 2 and 4. Their Julian day differences are about 1.34 and 1.0 days, versus about 0.82 for id 1. Direct subtraction reads the leading 2026 from both strings and gives zero throughout.`,code:`-- Input data (SQLite)
-- CREATE TABLE loans(id INTEGER, due TEXT, back TEXT);
-- INSERT INTO loans VALUES(1,'2026-06-12','2026-06-12 19:40');
-- INSERT INTO loans VALUES(2,'2026-06-12','2026-06-13 08:15');
-- INSERT INTO loans VALUES(3,'2026-06-20','2026-06-18');
-- INSERT INTO loans VALUES(4,'2026-06-30','2026-07-01');
-- INSERT INTO loans VALUES(5,'2026-07-02','2026-07-02');
SELECT id FROM loans
WHERE ____
ORDER BY id;`,option_explanations:[`The longer timestamp at id 1 sorts after the due date text, giving [1, 2, 4].`,`Removing the time before comparison leaves only IDs 2 and 4.`,`Only IDs 2 and 4 are at least a full day past midnight at the start of the due date.`,`Subtracting the strings uses their common numeric prefix, so every difference is zero.`,`The next calendar date works across month boundaries too, leaving IDs 2 and 4.`]},"sql-agg-03@v1":{title:`Rentals by shop`,prompt:`What does the query return?`,hints:[`Count the rentals for each shop, then write down the rows left after HAVING.`,`What does each aggregate measure after GROUP BY, and what does HAVING filter?`],explanation:`The counts are 2 for S1, 3 for S2 and 1 each for S3 and S4. HAVING keeps S1 and S2. Each surviving group contributes its own count, so sorting by shop gives [2, 3]. To count qualifying shops, put the grouped query in a CTE and count its rows in an outer query.`,code:`-- Input data (SQLite)
-- CREATE TABLE rentals(id INTEGER, shop TEXT);
-- INSERT INTO rentals VALUES(1,'S2');
-- INSERT INTO rentals VALUES(2,'S4');
-- INSERT INTO rentals VALUES(3,'S2');
-- INSERT INTO rentals VALUES(4,'S1');
-- INSERT INTO rentals VALUES(5,'S2');
-- INSERT INTO rentals VALUES(6,'S1');
-- INSERT INTO rentals VALUES(7,'S3');
SELECT COUNT(*) FROM rentals
GROUP BY shop
HAVING COUNT(*) >= 2
ORDER BY shop;`,choice_feedback:{2:`Does COUNT(*) count the groups that survive HAVING?`,5:`Are the surviving groups combined before COUNT(*) runs?`,7:`What effect does grouping by shop have on the scope of COUNT(*)?`}},"sql-agg-04@v1":{title:`Team sales report`,prompt:`Select all queries that return 95, the largest of the team sales totals in won. Start each option with the data shown.`,hints:[`For each team, write down both its total and its largest single sale.`,`Track which values ORDER BY ranks before LIMIT, or which rows the outer aggregate reads from the CTE.`],explanation:`Team totals are A = 90, B = 95 and C = 75. Option 1 finds the maximum of those totals, and option 4 sorts the totals from largest to smallest and keeps the first. The largest single sale is 70. Sorting by that measure puts A first and returns 90. Adding the team maxima gives 70 + 50 + 60 = 180.`,code:`-- Input data (SQLite)
-- CREATE TABLE sales(id INTEGER, team TEXT, won INTEGER);
-- INSERT INTO sales VALUES(1,'A',70);
-- INSERT INTO sales VALUES(2,'B',45);
-- INSERT INTO sales VALUES(3,'A',20);
-- INSERT INTO sales VALUES(4,'C',60);
-- INSERT INTO sales VALUES(5,'B',50);
-- INSERT INTO sales VALUES(6,'C',15);
____;`,option_explanations:[`The CTE produces the three team totals. MAX selects 95.`,`The largest individual sale is 70.`,`Team A has the largest single sale, so its total of 90 comes first.`,`Sorting team totals in descending order puts 95 first, and LIMIT keeps that row.`,`Adding each team's largest sale gives 70 + 50 + 60 = 180.`]},"sql-window-21@v1":{title:`Hours by task step`,prompt:`Which list does the query return, in order?`,hints:[`Arrange the steps in window order. Mark the first and last rows included in each sum.`,`What frame does SUM use with just ORDER BY in OVER? What does the final ORDER BY control?`],explanation:`The window starts at step 5 and works down to step 1. Step 5 gets 2 hours, then the totals grow to 3, 7, 9 and 12. Each step now carries the total from that step through the last. The final sort displays steps in ascending order, giving [12, 9, 7, 3, 2].`,code:`-- Input data (SQLite)
-- CREATE TABLE tasks(step INTEGER, hrs INTEGER);
-- INSERT INTO tasks VALUES(1,3);
-- INSERT INTO tasks VALUES(2,2);
-- INSERT INTO tasks VALUES(3,4);
-- INSERT INTO tasks VALUES(4,1);
-- INSERT INTO tasks VALUES(5,2);
SELECT SUM(hrs) OVER (
  ORDER BY step DESC) AS hrs_sum
FROM tasks ORDER BY step;`,choice_feedback:{"[3, 5, 9, 10, 12]":`Which ORDER BY determines the direction of accumulation?`,"[2, 3, 7, 9, 12]":`Does the order inside OVER also determine the display order?`,"[12, 12, 12, 12, 12]":`Does an ordered SUM window include all rows at every step?`}},"sql-join-12@v1":{title:`Daily sales comparison`,prompt:`The day column holds the day of the month. What does the query return?`,hints:[`For each t row, look for a y row with day equal to t.day - 1.`,`How does the self-join choose pairs? Compare JOIN and LEFT JOIN for unmatched days.`],explanation:`The condition requires y.day to be exactly one less than t.day. Day 2 matches day 1, giving 55 - 40 = 15. Day 5 matches day 4, giving 50 - 30 = 20. Days 1 and 4 have no rows for days 0 and 3, so the inner join drops them. The result is [15, 20].`,code:`-- Input data (SQLite)
-- CREATE TABLE sales(day INTEGER, won INTEGER);
-- INSERT INTO sales VALUES(1,40);
-- INSERT INTO sales VALUES(2,55);
-- INSERT INTO sales VALUES(4,30);
-- INSERT INTO sales VALUES(5,50);
SELECT t.won - y.won AS diff
FROM sales t JOIN sales y
  ON y.day = t.day - 1
ORDER BY t.day;`,choice_feedback:{"[15, -25, 20]":`Does subtracting 1 from the day find the preceding row even across a gap in dates?`,"[NULL, 15, NULL, 20]":`Does this JOIN preserve days without a match and fill in NULLs?`,"[-15, -20]":`Is y.day earlier or later than t.day under the stated equality?`}},"sql-where-04@v1":{title:`Ordering match scores`,prompt:`List teams alphabetically, with higher scores first within each team. Select all sort specifications that give [4, 2, 1, 5, 3]. Start each option with the data shown.`,hints:[`Identify the first key and its direction. Apply the next key to rows tied on the first.`,`Which column does each DESC apply to? When does a later sort key affect the result?`],explanation:`ORDER BY compares keys from left to right, using later keys to break ties. DESC applies only to the preceding key. Sorting team alphabetically and pt descending gives A's IDs 4 and 2, then B's 1, 5 and 3. Adding id cannot change this result because no two rows share both team and pt.`,code:`-- Input data (SQLite)
-- CREATE TABLE plays(id INTEGER, team TEXT, pt INTEGER);
-- INSERT INTO plays VALUES(1,'B',52);
-- INSERT INTO plays VALUES(2,'A',48);
-- INSERT INTO plays VALUES(3,'B',45);
-- INSERT INTO plays VALUES(4,'A',50);
-- INSERT INTO plays VALUES(5,'B',47);
SELECT id FROM plays
ORDER BY ____;`,option_explanations:[`Team B comes first and scores increase within each team, giving [3, 5, 1, 2, 4].`,`Scores take priority over teams, giving [1, 4, 2, 5, 3].`,`Both keys descend, so B comes first and the order is [1, 5, 3, 4, 2].`,`Team A comes first and higher scores lead within each team, giving [4, 2, 1, 5, 3].`,`No team has a tie on points, so the extra id key leaves [4, 2, 1, 5, 3] unchanged.`]},"sql-where-05@v1":{title:`Exam grades`,prompt:`Assign 'A' for 90 or more, 'B' for 80 through 89 and 'C' for lower or missing scores. Select all expressions that return ['A', 'C', 'B', 'C', 'B']. Start each option with the data shown.`,hints:[`Trace each expression for 93, exactly 80 and the NULL score at id 4.`,`Which WHEN wins if several match? Check comparisons with NULL and the boundaries of > and >=.`],explanation:`CASE takes the first true WHEN and uses ELSE if none is true. Comparisons with NULL are unknown, so the missing score takes ELSE. Option 2 tests the higher threshold first. Option 5 limits the B range so 93 reaches the A branch. Both give A for 93, B for 80 and 88, and C for 64 and NULL.`,code:`-- Input data (SQLite)
-- CREATE TABLE exams(id INTEGER, pt INTEGER);
-- INSERT INTO exams VALUES(1,93);
-- INSERT INTO exams VALUES(2,64);
-- INSERT INTO exams VALUES(3,80);
-- INSERT INTO exams VALUES(4,NULL);
-- INSERT INTO exams VALUES(5,88);
SELECT ____ AS grade
FROM exams ORDER BY id;`,option_explanations:[`The first test accepts 93 and gives it 'B' before the 'A' branch is reached.`,`Testing 90 first gives 93 an 'A', while 80 and 88 get 'B' and both remaining rows get 'C'.`,`Neither comparison is true for NULL, so the missing score gets 'A'.`,`The strict > test excludes exactly 80, giving it 'C'.`,`The first range excludes 93, so it reaches 'A'. The missing score falls through to 'C'.`]},"sql-agg-05@v1":{title:`Order amounts by rank`,prompt:`What does the query return?`,hints:[`Decide which rows LIMIT and OFFSET act on. Are they source rows or result rows?`,`Trace the aggregate, ordering and slicing stages. What unit does OFFSET skip?`],explanation:`Without GROUP BY, SUM first combines all five rows into one row containing 235. SQLite accepts ORDER BY won here. OFFSET 1 skips the only result row, leaving [] for LIMIT 2. A NULL sum would occur with empty input to SUM. To add 60 and 40, first select those rows with ORDER BY won DESC LIMIT 2 OFFSET 1 in a CTE, then sum them outside it.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, won INTEGER);
-- INSERT INTO orders VALUES(1,40);
-- INSERT INTO orders VALUES(2,75);
-- INSERT INTO orders VALUES(3,25);
-- INSERT INTO orders VALUES(4,60);
-- INSERT INTO orders VALUES(5,35);
SELECT SUM(won) FROM orders
ORDER BY won DESC
LIMIT 2 OFFSET 1;`,choice_feedback:{100:`Does LIMIT 2 OFFSET 1 choose the input rows before SUM runs?`,235:`Can OFFSET affect the output of an aggregate without GROUP BY?`,NULL:`Is skipping an aggregate result the same as giving SUM an empty input?`}},"sql-agg-06@v1":{title:`Sales over the last three days`,prompt:`Select all queries that find 70, the highest sales amount over the last three recorded days (3, 4 and 5). Start each option with the data shown.`,hints:[`List the rows each option places in r, then find their maximum.`,`Consider when WHERE filters rows, GROUP BY forms groups and ORDER BY and LIMIT select results relative to aggregation.`],explanation:`The outer MAX reads only r. Taking the last three daily rows gives 50, 30 and 70. Filtering to day >= 3 before the inner MAX gives a single 70. Grouping by day also lets the sort and limit keep the last three days. An unrestricted inner MAX produces 90 before LIMIT, and the earliest three days also include 90.`,code:`-- Input data (SQLite)
-- CREATE TABLE pay(day INTEGER, won INTEGER);
-- INSERT INTO pay VALUES(1,90);
-- INSERT INTO pay VALUES(2,40);
-- INSERT INTO pay VALUES(3,70);
-- INSERT INTO pay VALUES(4,30);
-- INSERT INTO pay VALUES(5,50);
WITH r AS (
  ____
)
SELECT MAX(won) FROM r;`,option_explanations:[`Descending day order leaves 50, 30 and 70 for the outer MAX.`,`The inner MAX combines all days into one row containing 90 before LIMIT applies.`,`Ascending order keeps the first three days, including the 90 on day 1.`,`WHERE limits the input to days 3 through 5, so the inner and outer maxima are both 70.`,`Grouping creates one result per day. Taking the latest three leaves a maximum of 70.`]},"sql-func-21@v1":{title:`Last day of a monthly pass`,prompt:`Select all sets of date modifiers that produce the pass end dates ['2027-04-09', '2027-03-01', '2027-05-14']. Start each option with the data shown.`,hints:[`Trace each of the three opening dates through every modifier in order.`,`What happens when the target month lacks the requested day? Compare calendar months with fixed day counts.`],explanation:`Adding a month and subtracting one day gives April 9 for March 10 and May 14 for April 15. For January 30, SQLite rolls the nonexistent February 30 two days past February 28 to March 2. Subtracting a day gives March 1. SQLite accepts both singular and plural units. A fixed 30 days works for the first two passes but ends the third on May 15.`,code:`-- Input data (SQLite)
-- CREATE TABLE pass(id INTEGER, opened TEXT);
-- INSERT INTO pass VALUES(1,'2027-03-10');
-- INSERT INTO pass VALUES(2,'2027-01-30');
-- INSERT INTO pass VALUES(3,'2027-04-15');
SELECT date(opened, ____) AS last_day
FROM pass ORDER BY id;`,option_explanations:[`Adding one month alone puts all three end dates one day late.`,`The month shift takes January 30 to March 2, then subtracting one day gives March 1. All three dates match.`,`The plural unit names have the same effect as the singular forms, so all dates match.`,`Adding 30 days to April 15 gives May 15, one day too late.`]},"sql-func-22@v1":{title:`First-quarter order count`,prompt:`What does the query return?`,hints:[`Check the type of the month returned by strftime before comparing it with 3.`,`Compare how SQLite handles text from a function and a column declared as TEXT when the other operand is numeric.`],explanation:`The format '%m' produces zero-padded text such as '02' and '03'. The function expression has no column affinity to trigger conversion, so the number 3 stays numeric. SQLite sorts numbers below text. Even '01' <= 3 is false, and COUNT(*) returns 0 without an error. For the first quarter, use strftime('%m', d) + 0 <= 3 or compare with the text '03'.`,code:`-- Input data (SQLite)
-- CREATE TABLE orders(id INTEGER, d TEXT);
-- INSERT INTO orders VALUES(1,'2026-02-11');
-- INSERT INTO orders VALUES(2,'2026-03-27');
-- INSERT INTO orders VALUES(3,'2026-07-04');
-- INSERT INTO orders VALUES(4,'2026-11-19');
-- INSERT INTO orders VALUES(5,'2026-01-08');
SELECT COUNT(*) FROM orders
WHERE strftime('%m', d) <= 3;`,choices:[`3`,`0`,`5`,`An error occurs`],answer:`0`,choice_feedback:{3:`Does strftime return the month as a number?`,5:`Does a function returning text give 3 the same conversion as a TEXT column would?`,"오류 발생":`Does SQLite raise an error when ordering text and numbers as Python would?`}},"sql-func-23@v1":{title:`Average delivery time`,prompt:`Which row does the query return? Read the columns from left to right.`,hints:[`Evaluate julianday(got) - julianday(sent) for each parcel before applying the aggregates.`,`Check the date formats SQLite accepts and how COUNT(*) and AVG handle NULLs.`],explanation:`The month in '2026-5-12' lacks a leading zero. SQLite cannot parse that date, so the second difference is NULL. The other differences are 4.0 and 2.0 days. COUNT(*) includes all three rows, while AVG uses just those two values, giving (3, 3.0). Store dates in YYYY-MM-DD form to avoid silently omitting an interval.`,code:`-- Input data (SQLite)
-- CREATE TABLE parcel(id INTEGER, sent TEXT, got TEXT);
-- INSERT INTO parcel VALUES(1,'2026-05-03','2026-05-07');
-- INSERT INTO parcel VALUES(2,'2026-5-12','2026-05-18');
-- INSERT INTO parcel VALUES(3,'2026-05-20','2026-05-22');
SELECT COUNT(*),
  AVG(julianday(got) - julianday(sent))
FROM parcel;`,choice_feedback:{"(3, 4.0)":`Can julianday parse the single-digit month in '2026-5-12' as written?`,"(3, 2.0)":`Does AVG substitute zero for a missing interval and divide by three?`,"(3, NULL)":`Does one NULL interval make the entire average NULL?`}},"sql-window-22@v1":{title:`Previous day's deliveries`,prompt:`Show the previous day's quantity, using 0 if the day has no predecessor or the previous quantity is missing. Select all expressions that give [0, 4, 0, 6]. Start each option with the data shown.`,hints:[`List the values LAG reads each day and distinguish a missing row from a missing quantity.`,`When is the third argument to LAG used? Compare addition and COALESCE on NULL inputs.`],explanation:`In day order, LAG gives [NULL, 4, NULL, 6]. Day 1 has no prior row, while day 3 looks back at a row containing NULL. The third argument handles only the missing row. Adding zero leaves NULL unchanged. An outer COALESCE handles either source of NULL, with or without a LAG default. Descending order looks toward later days instead.`,code:`-- Input data (SQLite)
-- CREATE TABLE recv(day INTEGER, qty INTEGER);
-- INSERT INTO recv VALUES(1,4);
-- INSERT INTO recv VALUES(2,NULL);
-- INSERT INTO recv VALUES(3,6);
-- INSERT INTO recv VALUES(4,3);
SELECT ____ AS prev
FROM recv ORDER BY day;`,option_explanations:[`The default covers day 1, while day 3 still reads NULL from day 2.`,`COALESCE replaces both missing results, giving [0, 4, 0, 6].`,`Adding zero to the NULL from day 2 still yields NULL on day 3.`,`Reversing the window order reads the next day in calendar order, giving [0, 6, 3, 0].`,`The LAG default handles the absent row and COALESCE handles the stored NULL, giving [0, 4, 0, 6].`]},"sql-window-23@v1":{title:`Records above the team average`,prompt:`The query should return IDs [1, 4, 5] for quantities above the average of all records on their team. It returns [4, 5]. Which line is wrong as written?`,hints:[`List each team's rows by id and identify the rows used to calculate each av.`,`Compare the roles of PARTITION BY and ORDER BY inside OVER with the final ORDER BY.`],explanation:`Line 10 creates a running average. A gets 6.0, 4.0 and 5.0 at IDs 1, 3 and 5. B gets 3.0 and 6.0 at IDs 2 and 4. ID 1 fails because 6 is not above 6.0. Change line 10 to PARTITION BY team) AS av to use 5.0 for all of A and 6.0 for all of B. This gives [1, 4, 5]. Using >= instead would also admit id 2. The final sort only arranges results.`,code:`-- Input data (SQLite)
-- CREATE TABLE picks(id INTEGER, team TEXT, qty INTEGER);
-- INSERT INTO picks VALUES(1,'A',6);
-- INSERT INTO picks VALUES(2,'B',3);
-- INSERT INTO picks VALUES(3,'A',2);
-- INSERT INTO picks VALUES(4,'B',9);
-- INSERT INTO picks VALUES(5,'A',7);
WITH t AS (
  SELECT id, qty, AVG(qty) OVER (
    PARTITION BY team ORDER BY id) AS av
  FROM picks)
SELECT id FROM t
WHERE qty > av
ORDER BY id;`,choice_feedback:{9:`Can a windowed AVG calculate a mean over an entire team?`,13:`Which other records would qualify if you changed > to >=?`,14:`Can the final ORDER BY determine the frame used by AVG?`}},"sql-window-24@v1":{title:`Booth attendance`,prompt:`Which list does the query return, in order?`,hints:[`List all four rows by day and mark the rows inside each frame.`,`What unit does ROWS count? How much of the frame is available at the end?`],explanation:`Each frame includes the current row and the next row in day order. Day 1 gets 3 + 5 = 8. Day 2 is followed by day 4, so it gets 5 + 2 = 7. Day 4 gets 2 + 6 = 8. Only day 5 itself is available at the end, giving [8, 7, 8, 6].`,code:`-- Input data (SQLite)
-- CREATE TABLE booth(day INTEGER, ppl INTEGER);
-- INSERT INTO booth VALUES(1,3);
-- INSERT INTO booth VALUES(2,5);
-- INSERT INTO booth VALUES(4,2);
-- INSERT INTO booth VALUES(5,6);
SELECT SUM(ppl) OVER (ORDER BY day
  ROWS BETWEEN CURRENT ROW AND
  1 FOLLOWING) AS pair
FROM booth ORDER BY day;`,choice_feedback:{"[8, 5, 8, 6]":`Does 1 FOLLOWING refer to the next calendar day or the next row?`,"[8, 7, 8, NULL]":`What values are still available to SUM in the last frame?`,"[3, 8, 7, 8]":`Which direction does FOLLOWING point in the specified order?`}},"sql-change-22@v1":{title:`Reversed bounds`,prompt:`Swap lo and hi only where lo exceeds hi. Select all options that leave row 2 at (4, 9). Start each option with the data shown.`,hints:[`Count the statements in each option. Track lo and hi for row 2 after each statement.`,`Compare the values read by multiple assignments in one UPDATE with those read by two separate statements.`],explanation:`Within one SQLite UPDATE, both assignments read the original values, so either assignment order swaps 9 and 4. A separate second UPDATE sees the changed row and tests WHERE again. Setting lo first leaves (4, 4), and setting hi first leaves (9, 9). Repeating a full swap leaves (4, 9) because the row no longer qualifies. Rows 1 and 3 never qualify.`,code:`-- Input data (SQLite)
-- CREATE TABLE band(id INTEGER, lo INTEGER, hi INTEGER);
-- INSERT INTO band VALUES(1,3,8);
-- INSERT INTO band VALUES(2,9,4);
-- INSERT INTO band VALUES(3,6,6);
____;
SELECT lo, hi FROM band WHERE id = 2;`,option_explanations:[`The first statement leaves (4, 4), so the second condition fails.`,`The first statement leaves (9, 9), so the second condition fails.`,`Both assignments read the original bounds, swapping (9, 4) to (4, 9).`,`Reversing the assignment order still swaps the two original values.`,`After the first swap, 4 > 9 is false and the second UPDATE leaves (4, 9) intact.`]},"sql-change-23@v1":{title:`Applying a price list`,prompt:`Run the statements in order. What does the final SELECT return?`,hints:[`Separate existing items from new ones. For each conflict, identify the row that supplies fixed.`,`When does the WHERE after DO UPDATE apply? Compare unqualified columns with columns prefixed by excluded.`],explanation:`Items S and R already exist. The WHERE on DO UPDATE checks the stored fixed value for each conflict. S has fixed = 1 and keeps 500. R has fixed = 0 and changes to 800. T is new, so it goes in at 700 without that test. Sorting by item gives R, S, T and [800, 500, 700]. The incoming flag would be excluded.fixed.`,code:`-- Input data (SQLite)
-- CREATE TABLE price(item TEXT UNIQUE, won INTEGER, fixed INTEGER);
-- INSERT INTO price VALUES('S',500,1);
-- INSERT INTO price VALUES('R',900,0);
INSERT INTO price VALUES('S',450,0),
  ('R',800,0),('T',700,1)
ON CONFLICT(item) DO UPDATE
SET won = excluded.won
WHERE fixed = 0;
SELECT won FROM price ORDER BY item;`,choice_feedback:{"[800, 450, 700]":`Does the unqualified fixed come from the proposed row for S?`,"[900, 500]":`Does one conflict failing the WHERE test cancel the whole statement?`,"[800, 500]":`Does the WHERE on DO UPDATE also filter new items like T?`}},"sql-func-24@v1":{title:`A pickup date comparison`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`Check the input to each expression separately, including the format of the comparison value.`,`Check the date format and find the first differing character in the two original strings.`],explanation:`The month in '2038-2-04' has one digit. SQLite's date function cannot parse it and returns NULL. The second expression compares the original strings. After '2038-', the character '2' is greater than '1', so the less-than test returns 0. The result is (NULL, 0).`,code:`-- Input data (SQLite)
-- CREATE TABLE pickup(id INTEGER, d TEXT);
-- INSERT INTO pickup VALUES(1,'2038-01-06');
-- INSERT INTO pickup VALUES(2,'2038-2-04');
-- INSERT INTO pickup VALUES(3,'2038-05-08');
-- INSERT INTO pickup VALUES(4,'2038-10-02');
-- INSERT INTO pickup VALUES(5,'2038-12-09');
SELECT date(d), d < '2038-10-01'
FROM pickup WHERE id = 2;`,choice_feedback:{"('2038-02-04', 1)":`Do both expressions automatically pad the month to two digits?`,"(NULL, 1)":`Does comparison of the original strings follow calendar order when the date conversion fails?`,"('2038-02-04', 0)":`Does date supply a leading zero for a single-digit month?`}},"sql-change-24@v1":{title:`Stock after a trial run`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`Track which rows are present and what quantities they hold at the final SELECT.`,`Check which changes inside the transaction were committed.`],explanation:`ROLLBACK undoes the deletion, insertion and quantity update since BEGIN. All five original rows remain, and 2 + 4 + 1 + 3 + 5 = 15. The result is (5, 15). The rollback restores both the row set and the values in those rows.`,code:`-- Input data (SQLite)
-- CREATE TABLE crate(id INTEGER, qty INTEGER);
-- INSERT INTO crate VALUES(1,2);
-- INSERT INTO crate VALUES(2,4);
-- INSERT INTO crate VALUES(3,1);
-- INSERT INTO crate VALUES(4,3);
-- INSERT INTO crate VALUES(5,5);
BEGIN;
DELETE FROM crate WHERE id = 1;
INSERT INTO crate VALUES(6,8);
UPDATE crate SET qty = 0 WHERE id = 2;
ROLLBACK;
SELECT COUNT(*), SUM(qty) FROM crate;`,choice_feedback:{"(5, 17)":`Which changes can still be seen after ROLLBACK?`,"(5, 21)":`Does ROLLBACK apply only to UPDATE, leaving inserts and deletes in place?`,"(5, 11)":`Does ROLLBACK restore the row set but leave changes to existing quantities in place?`}},"sql-agg-07@v1":{title:`Team report after a cutoff`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`Find the number of rows produced by the inner query before considering the outer one.`,`How many rows do grouped and ungrouped aggregates produce on empty input?`],explanation:`No day exceeds 8, so there are no team groups and g has zero rows. The outer query aggregates without grouping and returns one row. COUNT(*) is 0 and SUM(n) is NULL. COALESCE replaces that NULL with 0, giving (0, 0).`,code:`-- Input data (SQLite)
-- CREATE TABLE task(id INTEGER, team TEXT, day INTEGER);
-- INSERT INTO task VALUES(1,'A',1);
-- INSERT INTO task VALUES(2,'A',2);
-- INSERT INTO task VALUES(3,'A',3);
-- INSERT INTO task VALUES(4,'B',4);
-- INSERT INTO task VALUES(5,'C',5);
WITH g AS (
  SELECT team, COUNT(*) AS n
  FROM task WHERE day > 8
  GROUP BY team
)
SELECT COUNT(*), COALESCE(SUM(n), 0)
FROM g;`,choice_feedback:{"(1, 0)":`Does the inner GROUP BY create a single group with a count of zero for empty input?`,"(0, NULL)":`Can COALESCE still act on the result of an empty SUM?`,"(3, 5)":`Which rows reach the grouping step after the date filter?`}},"sql-window-25@v1":{title:`A receipt in the middle`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`Find the neighbors of the selected row in day order.`,`Are the boundaries in ROWS measured by date differences or positions in the sorted rows?`],explanation:`The rows immediately before and after id 3 are IDs 2 and 4. ROWS counts positions, so day 8 is the next row despite the gap in dates. The frame includes all three quantities, giving 4 + 1 + 5 = 10.`,code:`-- Input data (SQLite)
-- CREATE TABLE recv(id INTEGER, day INTEGER, qty INTEGER);
-- INSERT INTO recv VALUES(1,1,2);
-- INSERT INTO recv VALUES(2,3,4);
-- INSERT INTO recv VALUES(3,4,1);
-- INSERT INTO recv VALUES(4,8,5);
-- INSERT INTO recv VALUES(5,9,3);
WITH r AS (
  SELECT id, SUM(qty) OVER (
    ORDER BY day ROWS BETWEEN
    1 PRECEDING AND 1 FOLLOWING
  ) AS total FROM recv
)
SELECT total FROM r WHERE id = 3;`,choice_feedback:{7:`Does a frame starting at 1 PRECEDING extend back to the first row in the table?`,6:`Where does the frame start relative to the current row?`,5:`Does one row on either side mean within one calendar day?`}},"sql-func-25@v1":{title:`Formatting shipment labels`,prompt:`Remove outer spaces, capitalize every letter and preserve internal spaces. Select all expressions that return ['AB', 'A B', 'AB', 'A B', 'AB'] for these labels.`,hints:[`Check the spaces at each end, the spaces inside and the letter case independently.`,`Evaluate nested functions from the inside out. Which characters does each call affect?`],explanation:`These labels need both trimming and uppercase letters. UPPER and TRIM work in either order here and leave internal spaces intact. UPPER alone leaves outer spaces, TRIM alone leaves lowercase letters, and LOWER gives the wrong case.`,code:`-- Input data (SQLite)
-- CREATE TABLE label(id INTEGER, tag TEXT);
-- INSERT INTO label VALUES(1,' ab ');
-- INSERT INTO label VALUES(2,' a b ');
-- INSERT INTO label VALUES(3,'AB');
-- INSERT INTO label VALUES(4,'A B');
-- INSERT INTO label VALUES(5,' ab');
WITH formatted AS (
  SELECT id, ____ AS tag
  FROM label
)
SELECT tag FROM formatted ORDER BY id;`,option_explanations:[`Trimming first removes the outer spaces and UPPER changes the letters while preserving the inner space.`,`Uppercasing first and trimming second produces the same five labels.`,`The letters are uppercase, but outer spaces remain at IDs 1, 2 and 5.`,`Outer spaces disappear, but IDs 1, 2 and 5 still contain lowercase letters.`,`The result contains 'ab' and 'a b' in lowercase.`]},"sql-change-25@v1":{title:`Shipping from ready bins`,prompt:`Quantities are integers. Ship one unit only from bins where ready is 1 and the original quantity is positive. Select all conditions that leave [2, 0, 0, 4, 1, -1]. Start each option with fresh data.`,hints:[`Sort the bins by positive, zero and negative quantities, then check readiness.`,`Evaluate WHERE on the original row. Which combinations of quantity and readiness pass each condition?`],explanation:`Only IDs 1, 3 and 5 are ready with positive quantities. ID 2 has zero, id 6 is negative and id 4 is unready. For integers, > 0 and >= 1 select the same values. Reversing the order of the AND tests has no effect. Using >= 0 includes zero, <> 0 includes negatives, and omitting readiness changes id 4.`,code:`-- Input data (SQLite)
-- CREATE TABLE stock(id INTEGER, qty INTEGER, ready INTEGER);
-- INSERT INTO stock VALUES(1,3,1);
-- INSERT INTO stock VALUES(2,0,1);
-- INSERT INTO stock VALUES(3,1,1);
-- INSERT INTO stock VALUES(4,4,0);
-- INSERT INTO stock VALUES(5,2,1);
-- INSERT INTO stock VALUES(6,-1,1);
UPDATE stock
SET qty = qty - 1
WHERE ____;
SELECT qty FROM stock
ORDER BY id;`,option_explanations:[`Both tests hold for IDs 1, 3 and 5, so only those bins lose one unit.`,`Including zero reduces id 2 to -1.`,`The positive quantity at id 4 drops to 3 even though that bin is unready.`,`The negative quantity at id 6 also passes and drops to -2.`,`For integer quantities, at least 1 means positive. The readiness check limits the update to IDs 1, 3 and 5.`]},"sql-change-26@v1":{title:`Comparing incoming quantities`,prompt:`For existing IDs, keep the larger quantity. Rewriting an equal value is fine. Add new IDs. Select all conditions that leave [5, 7, 2, 0, 4, 1]. Start each option with fresh data.`,hints:[`Separate the two existing IDs from the new one and note the values available for comparison.`,`For each conflict, write down the unqualified qty and the value of excluded.qty separately.`],explanation:`For id 1 the incoming 5 exceeds the stored 3, while for id 2 the incoming 2 is below the stored 7. The unqualified qty is the stored value, and excluded.qty is the incoming value. Reversing both operands and the inequality gives the same test. Allowing equality leaves the same quantities. ID 6 is a new insert, so the update filter never applies to it.`,code:`-- Input data (SQLite)
-- CREATE TABLE inv(id INTEGER PRIMARY KEY, qty INTEGER);
-- INSERT INTO inv VALUES(1,3);
-- INSERT INTO inv VALUES(2,7);
-- INSERT INTO inv VALUES(3,2);
-- INSERT INTO inv VALUES(4,0);
-- INSERT INTO inv VALUES(5,4);
INSERT INTO inv(id, qty)
VALUES(1,5),(2,2),(6,1)
ON CONFLICT(id) DO UPDATE
SET qty = excluded.qty
WHERE ____;
SELECT qty FROM inv
ORDER BY id;`,option_explanations:[`Only the stored 3 is smaller than its incoming value, so id 1 becomes 5 and id 2 stays 7.`,`Comparing qty with itself never gives true, so id 1 stays 3.`,`The proposed quantity exceeds the stored one only at id 1, giving the desired update.`,`The comparison accepts smaller deliveries, leaving id 1 at 3 and changing id 2 to 2.`,`Allowing equal quantities also works because replacing a value with itself leaves it unchanged.`]},"sql-agg-08@v1":{title:`Largest team total`,prompt:`Each source row is one job. Sum all job quantities for each team, then report the largest team total. Select all queries that give 9 for the data shown.`,hints:[`Does v represent a single job or a team total?`,`List the rows that feed each aggregate, keeping the inner and outer query stages separate.`],explanation:`The totals are 9 for A, 6 for B and 7 for C. The outer MAX can read all three totals or just the largest after descending sort and LIMIT 1. The largest individual job has quantity 7, while the overall sum is 22. SQLite rejects MAX(SUM(qty)) at a single aggregation level.`,code:`-- Input data (SQLite)
-- CREATE TABLE bag(id INTEGER, team TEXT, qty INTEGER);
-- INSERT INTO bag VALUES(1,'A',2);
-- INSERT INTO bag VALUES(2,'A',7);
-- INSERT INTO bag VALUES(3,'B',5);
-- INSERT INTO bag VALUES(4,'B',1);
-- INSERT INTO bag VALUES(5,'C',4);
-- INSERT INTO bag VALUES(6,'C',3);
WITH totals AS (
  ____
)
SELECT MAX(v)
FROM totals;`,option_explanations:[`GROUP BY produces 9, 6 and 7. The outer MAX returns 9.`,`The largest of the individual team maxima is 7.`,`Summing without grouping gives a single total of 22.`,`Sorting the team totals in descending order keeps just 9, so the outer MAX returns 9.`,`Nesting these two aggregates at the same query level causes a SQLite aggregate misuse error.`]},"sql-where-06@v1":{title:`Jobs with receipt tags`,prompt:`List each job once if at least one tag bears its id. A NULL tag id matches no job. Select all conditions that return [1, 3, 5] for the data shown.`,hints:[`Distinguish a subquery returning a row containing NULL from one returning no rows.`,`Check the rows that EXISTS sees, especially when the subquery contains COUNT.`],explanation:`EXISTS checks whether any rows are returned. Selecting NULL or 1 from matching tags gives the same job IDs. IN also keeps each job just once despite duplicate tags. An ungrouped COUNT(*) returns a row even when its value is zero, so that EXISTS test accepts every job. With NULL in the list, NOT IN is never true here.`,code:`-- Input data (SQLite)
-- CREATE TABLE job(id INTEGER);
-- INSERT INTO job VALUES(1);
-- INSERT INTO job VALUES(2);
-- INSERT INTO job VALUES(3);
-- INSERT INTO job VALUES(4);
-- INSERT INTO job VALUES(5);
-- CREATE TABLE tag(job_id INTEGER);
-- INSERT INTO tag VALUES(1);
-- INSERT INTO tag VALUES(1);
-- INSERT INTO tag VALUES(3);
-- INSERT INTO tag VALUES(NULL);
-- INSERT INTO tag VALUES(5);
SELECT id FROM job
WHERE ____
ORDER BY id;`,option_explanations:[`A matching tag produces a row even when its selected value is NULL, keeping IDs 1, 3 and 5.`,`COUNT(*) always returns a row, even for zero matches, so all five jobs pass.`,`IN checks membership. The two tags for job 1 still give a single job row.`,`Selecting 1 from matching tags produces rows for IDs 1, 3 and 5 only.`,`Matches make NOT IN false, and the NULL in the list makes it unknown for the remaining IDs.`]},"sql-join-13@v1":{title:`Workers and shifts`,prompt:`Keep all five workers. Show one row per shift, or one row with missing shift details for a worker with no shifts. Select all joins that give 8 rows for the data shown.`,hints:[`Identify the unmatched rows each join preserves on either side.`,`Count workers with multiple matches separately from workers with no match.`],explanation:`Worker 1 has two shifts and worker 2 has three. Workers 3, 4 and 5 each need a single unmatched row, giving 8. This works with worker on the right of RIGHT JOIN or the left of LEFT JOIN. Preserving shifts alone gives 6 rows, an inner join gives 5, and a full join includes the extra shift for worker 9, giving 9.`,code:`-- Input data (SQLite)
-- CREATE TABLE worker(id INTEGER);
-- INSERT INTO worker VALUES(1);
-- INSERT INTO worker VALUES(2);
-- INSERT INTO worker VALUES(3);
-- INSERT INTO worker VALUES(4);
-- INSERT INTO worker VALUES(5);
-- CREATE TABLE shift(id INTEGER, worker_id INTEGER);
-- INSERT INTO shift VALUES(1,1);
-- INSERT INTO shift VALUES(2,1);
-- INSERT INTO shift VALUES(3,2);
-- INSERT INTO shift VALUES(4,2);
-- INSERT INTO shift VALUES(5,2);
-- INSERT INTO shift VALUES(6,9);
WITH joined AS (
  SELECT w.id AS worker
  FROM ____
)
SELECT COUNT(*) FROM joined;`,option_explanations:[`Preserving shifts keeps all six shift rows, including the one for worker 9.`,`Preserving workers gives 2 + 3 matched rows and 3 unmatched worker rows, for 8 total.`,`The inner join keeps only the five shifts with matching workers.`,`All five workers stay, with separate rows for each match, giving 2 + 3 + 1 + 1 + 1 = 8.`,`The full join also keeps the shift for worker 9, bringing the total to 9.`]},"sql-func-26@v1":{title:`Two counts of scan dates`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`List the values each function produces for the five rows.`,`Check for duplicates separately at the day level and at the year-month level.`],explanation:`Removing the time leaves June 30, July 1 and July 3. Keeping only year and month leaves '2042-06' and '2042-07'. Each COUNT(DISTINCT ...) counts unique results of its own expression, giving (3, 2).`,code:`-- Input data (SQLite)
-- CREATE TABLE scan(id INTEGER, at TEXT);
-- INSERT INTO scan VALUES(1,'2042-06-30 08:00');
-- INSERT INTO scan VALUES(2,'2042-06-30 18:00');
-- INSERT INTO scan VALUES(3,'2042-07-01 09:00');
-- INSERT INTO scan VALUES(4,'2042-07-01 09:00');
-- INSERT INTO scan VALUES(5,'2042-07-03 12:00');
SELECT COUNT(DISTINCT date(at)),
  COUNT(DISTINCT strftime('%Y-%m', at))
FROM scan;`,choice_feedback:{"(4, 2)":`Does date preserve the two different times on June 30?`,"(5, 5)":`Does DISTINCT apply to the values produced by a function?`,"(3, 3)":`Does the format '%Y-%m' keep the day of the month?`}},"sql-window-26@v1":{title:`Before the first receipt`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`Locate the start and end of each frame relative to the current row.`,`Which rows actually fall in that interval? Check what each aggregate returns for empty input.`],explanation:`Both bounds point to the immediately preceding row, excluding the current row. ID 1 has no predecessor, so its frame is empty. SUM gives NULL and COUNT(qty) gives 0, for (NULL, 0).`,code:`-- Input data (SQLite)
-- CREATE TABLE recv(id INTEGER, qty INTEGER);
-- INSERT INTO recv VALUES(1,2);
-- INSERT INTO recv VALUES(2,NULL);
-- INSERT INTO recv VALUES(3,4);
-- INSERT INTO recv VALUES(4,1);
-- INSERT INTO recv VALUES(5,3);
WITH r AS (
  SELECT id,
    SUM(qty) OVER (ORDER BY id ROWS BETWEEN
      1 PRECEDING AND 1 PRECEDING) AS s,
    COUNT(qty) OVER (ORDER BY id ROWS BETWEEN
      1 PRECEDING AND 1 PRECEDING) AS n
  FROM recv
)
SELECT s, n FROM r WHERE id = 1;`,choice_feedback:{"(0, 0)":`Do SUM and COUNT return the same value for an empty frame?`,"(2, 1)":`Is the current row automatically included when both bounds point to a preceding row?`,"(NULL, 1)":`Does COUNT include the displayed row even if it falls outside the frame?`}},"sql-window-28@v1":{title:`Two counts for a work team`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`Identify the rows grouped by the inner query and the rows displayed by the outer query.`,`Compare counting rows with counting populated quantity fields.`],explanation:`ID 1 belongs to team E along with IDs 3 and 5. COUNT(*) includes all three rows. COUNT(qty) skips the NULL at id 1, giving (3, 2). The outer WHERE selects id 1 after the counts have been assigned.`,code:`-- Input data (SQLite)
-- CREATE TABLE job(id INTEGER, team TEXT, qty INTEGER);
-- INSERT INTO job VALUES(1,'E',NULL);
-- INSERT INTO job VALUES(2,'W',4);
-- INSERT INTO job VALUES(3,'E',2);
-- INSERT INTO job VALUES(4,'W',NULL);
-- INSERT INTO job VALUES(5,'E',3);
WITH r AS (
  SELECT id,
    COUNT(*) OVER (PARTITION BY team) AS all_n,
    COUNT(qty) OVER (PARTITION BY team) AS known_n
  FROM job
)
SELECT all_n, known_n FROM r WHERE id = 1;`,choice_feedback:{"(1, 0)":`Does the outer id filter restrict the input to the window functions?`,"(3, 3)":`Does COUNT(qty) include rows with missing quantities?`,"(5, 3)":`Which rows share a partition with id 1?`}},"sql-join-14@v1":{title:`Visits and operating periods`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`List every period that matches each visit and mark visits with no matches.`,`Check both endpoint comparisons, then identify what each COUNT includes.`],explanation:`Day 1 matches only the first period, day 3 matches both, and day 4 matches only the second. These produce four matches. The visits with day 6 and NULL lack matches, but LEFT JOIN keeps one row for each. There are six rows and four non-NULL b.id values, giving (6, 4).`,code:`-- Input data (SQLite)
-- CREATE TABLE visit(id INTEGER, day INTEGER);
-- INSERT INTO visit VALUES(1,1);
-- INSERT INTO visit VALUES(2,3);
-- INSERT INTO visit VALUES(3,4);
-- INSERT INTO visit VALUES(4,6);
-- INSERT INTO visit VALUES(5,NULL);
-- CREATE TABLE band(id INTEGER, lo INTEGER, hi INTEGER);
-- INSERT INTO band VALUES(1,1,4);
-- INSERT INTO band VALUES(2,3,5);
SELECT COUNT(*), COUNT(b.id)
FROM visit v LEFT JOIN band b
  ON v.day >= b.lo AND v.day < b.hi;`,choice_feedback:{"(5, 3)":`Can a single visit match more than one period?`,"(4, 4)":`What happens to unmatched visits in this LEFT JOIN?`,"(7, 5)":`Is a visit on the upper endpoint hi included in that period?`}},"sql-change-27@v1":{title:`Stock with missing quantities`,prompt:`The comments show the full SQLite input, including all columns and rows. What does the query return from this starting state? NULL means a missing value.`,hints:[`List the stored and incoming quantities separately for each item.`,`Check both operands for conflicting rows and trace the path for an item with no conflict.`],explanation:`For ash, adding 2 to NULL yields NULL. For birch, 4 + 2 gives 6. The new item oak has no conflict and is inserted with quantity 5. The result in sku order is [NULL, 6, 5].`,code:`-- Input data (SQLite)
-- CREATE TABLE stock(sku TEXT UNIQUE, qty INTEGER);
-- INSERT INTO stock VALUES('ash',NULL);
-- INSERT INTO stock VALUES('birch',4);
-- INSERT INTO stock VALUES('cedar',1);
-- INSERT INTO stock VALUES('elm',3);
-- INSERT INTO stock VALUES('fir',0);
INSERT INTO stock VALUES('ash',2),
  ('birch',2),('oak',5)
ON CONFLICT(sku) DO UPDATE
SET qty = qty + excluded.qty;
SELECT qty FROM stock
WHERE sku IN ('ash','birch','oak')
ORDER BY sku;`,choice_feedback:{"[2, 6, 5]":`Does addition automatically treat a missing quantity as zero?`,"[2, 2, 5]":`Does adding qty and excluded.qty simply replace the stored quantity with the incoming one?`,"[NULL, 6]":`Does ON CONFLICT prevent the insertion of new items?`}},"sql-func-27@v1":{title:`Shipment label lengths`,prompt:`Count the distinct label lengths after trimming outer spaces. Preserve internal spaces and empty strings. Select all expressions that return 3. Start each option with fresh data.`,hints:[`Write down each trimmed label next to its character count.`,`Which values are being checked for duplicates, the labels or their lengths?`],explanation:`The trimmed labels are 'aa', 'b b', 'CC', '' and ''. Their lengths are 2, 3, 2, 0 and 0. The three distinct lengths are 0, 2 and 3. Uppercasing these letters leaves their lengths unchanged. Counting unique labels gives four, while counting all calculated lengths gives five.`,code:`-- Input data (SQLite)
-- CREATE TABLE label(id INTEGER, tag TEXT);
-- INSERT INTO label VALUES(1,' aa ');
-- INSERT INTO label VALUES(2,'b b');
-- INSERT INTO label VALUES(3,'CC');
-- INSERT INTO label VALUES(4,'');
-- INSERT INTO label VALUES(5,'  ');
WITH batch AS (
  SELECT tag
  FROM label
)
SELECT ____ AS kinds
FROM batch;`,option_explanations:[`The four distinct labels are 'aa', 'b b', 'CC' and ''.`,`All five lengths are non-NULL, including both zeros, so COUNT returns 5.`,`The trimmed lengths reduce to three distinct values, 0, 2 and 3.`,`Before trimming, the lengths are 4, 3, 2, 0 and 2, giving four distinct lengths.`,`Converting these labels to uppercase preserves the three distinct trimmed lengths.`]},"sql-func-28@v1":{title:`Fallback labels`,prompt:`Use the trimmed main label if it has text. If main is NULL or trims to '', use backup. If backup is also NULL, display 'HD'. Select all expressions that give ['fern', 'pine', 'oak', 'HD', 'elm']. Start each option with fresh data.`,hints:[`Mark the rows where the label should come from the next available source.`,`Work from the innermost call outward, keeping NULL and an empty string distinct.`],explanation:`Option 4 substitutes '' for a missing main and trims it. NULLIF converts an empty result to NULL, letting COALESCE choose backup. Only a missing backup needs 'HD'. COALESCE alone accepts empty strings, and prioritizing backup would hide valid main labels like 'oak' and 'elm'.`,code:`-- Input data (SQLite)
-- CREATE TABLE note(id INTEGER, main TEXT, backup TEXT);
-- INSERT INTO note VALUES(1,NULL,'fern');
-- INSERT INTO note VALUES(2,'  ','pine');
-- INSERT INTO note VALUES(3,' oak ','cedar');
-- INSERT INTO note VALUES(4,'',NULL);
-- INSERT INTO note VALUES(5,'elm','ash');
WITH shown AS (
  SELECT id, ____ AS tag
  FROM note
)
SELECT tag FROM shown
ORDER BY id;`,choices:[`COALESCE(TRIM(COALESCE(main,'')), COALESCE(backup,'HD'))`,`COALESCE(NULLIF(COALESCE(main,''),''), COALESCE(backup,'HD'))`,`COALESCE(NULLIF(TRIM(COALESCE(main,'')),backup),'HD')`,`COALESCE(NULLIF(TRIM(COALESCE(main,'')),''), COALESCE(backup,'HD'))`,`COALESCE(COALESCE(backup,'HD'), NULLIF(TRIM(COALESCE(main,'')),''))`],option_explanations:[`The trimmed result can be '', which COALESCE accepts instead of using backup.`,`Without trimming, the spaces at id 2 stay and id 3 keeps its outer spaces.`,`NULLIF compares the trimmed text with backup, so an empty main at id 1 fails to pick 'fern'.`,`NULLIF converts trimmed blanks to NULL, so backup supplies 'fern' and 'pine' and id 4 gets 'HD'.`,`Prioritizing backup gives 'cedar' and 'ash' where the main labels should be 'oak' and 'elm'.`]},"sql-window-27@v1":{title:`Quantities left in the queue`,prompt:`Process jobs in ascending id order. Each row should show the total quantity still to process after that job, or 0 if none remain. Select all expressions that give [11, 9, 4, 3, 0]. Start each option with fresh data.`,hints:[`For each row, separate completed jobs from those still ahead.`,`Check whether the current row contributes to each overall, running or framed sum.`],explanation:`Subtracting the running total through the current job from 15 leaves only later jobs. Summing from the next row through the end also works when the empty final sum becomes 0. A descending running total includes the current job, so subtracting its quantity gives the same remaining amount. The ascending running total alone measures completed work.`,code:`-- Input data (SQLite)
-- CREATE TABLE queue(id INTEGER, qty INTEGER);
-- INSERT INTO queue VALUES(1,4);
-- INSERT INTO queue VALUES(2,2);
-- INSERT INTO queue VALUES(3,5);
-- INSERT INTO queue VALUES(4,1);
-- INSERT INTO queue VALUES(5,3);
WITH r AS (
  SELECT id, ____ AS remaining
  FROM queue
)
SELECT remaining FROM r
ORDER BY id;`,option_explanations:[`The ascending sum tracks completed quantities, giving [4, 6, 11, 12, 15].`,`Subtracting work completed so far from 15 gives [11, 9, 4, 3, 0].`,`The frame starts at the next job, and COALESCE supplies 0 for the empty final frame.`,`The reverse sum includes the current job, giving [15, 11, 9, 4, 3].`,`Subtracting the current quantity from the reverse sum leaves only later jobs.`]},"sql-where-07@v1":{title:`Comparing two input codes`,prompt:`Keep rows with equal codes or two NULLs. An empty string is a valid code and differs from NULL. Select all conditions that return [1, 2, 6]. Start each option with fresh data.`,hints:[`Look closely at rows pairing an empty code with a missing value.`,`Test each condition on two NULLs, one NULL and two matching non-NULL codes.`],explanation:`IDs 2 and 6 have matching codes, and id 1 has two NULLs. SQLite's IS works here, as does adding an explicit test for two NULLs to equality. COALESCE can use that test when equality is unknown. Replacing NULLs with '' first also admits IDs 3 and 4, while equality alone misses id 1.`,code:`-- Input data (SQLite)
-- CREATE TABLE pair(id INTEGER, a TEXT, b TEXT);
-- INSERT INTO pair VALUES(1,NULL,NULL);
-- INSERT INTO pair VALUES(2,'k','k');
-- INSERT INTO pair VALUES(3,'',NULL);
-- INSERT INTO pair VALUES(4,NULL,'');
-- INSERT INTO pair VALUES(5,'k','m');
-- INSERT INTO pair VALUES(6,'','');
SELECT
  id
FROM pair
WHERE ____
ORDER BY id;`,option_explanations:[`IS accepts two NULLs and matching codes while distinguishing NULL from ''.`,`The extra test covers id 1, and equality covers IDs 2 and 6.`,`Replacing missing values with '' also makes IDs 3 and 4 match.`,`When equality yields NULL, COALESCE checks whether both values are missing, admitting id 1 but excluding 3 and 4.`,`Equality alone is unknown for two NULLs, so only IDs 2 and 6 remain.`]},"sql-agg-09@v1":{title:`Counting paying buyers`,prompt:`Count distinct buyer codes on 'paid' records. Count each buyer once and exclude NULL codes. Select all expressions that return 2. Start each option with fresh data.`,hints:[`Distinguish the number of payments from the number of distinct buyer codes.`,`List the actual values each CASE branch passes to COUNT.`],explanation:`The paid rows contain 'oak', 'oak', 'ash' and NULL. CASE yields NULL for other rows, DISTINCT merges the repeated 'oak', and COUNT ignores NULL. That leaves two buyers. Ignoring state adds 'elm'. Counting payments gives four, including one without a buyer code. Using 'WT' for unpaid rows adds a distinct value.`,code:`-- Input data (SQLite)
-- CREATE TABLE sale(id INTEGER, buyer TEXT, state TEXT);
-- INSERT INTO sale VALUES(1,'oak','paid');
-- INSERT INTO sale VALUES(2,'oak','paid');
-- INSERT INTO sale VALUES(3,'elm','hold');
-- INSERT INTO sale VALUES(4,'ash','paid');
-- INSERT INTO sale VALUES(5,'elm',NULL);
-- INSERT INTO sale VALUES(6,NULL,'paid');
WITH batch AS (
  SELECT buyer, state
  FROM sale
)
SELECT ____ AS buyers
FROM batch;`,choices:[`COUNT(DISTINCT buyer)`,`COUNT(DISTINCT CASE WHEN state='paid' THEN buyer END)`,`COUNT(CASE WHEN state='paid' THEN 1 END)`,`COUNT(DISTINCT CASE WHEN state='paid' THEN buyer ELSE NULL END)`,`COUNT(DISTINCT CASE WHEN state='paid' THEN buyer ELSE 'WT' END)`],option_explanations:[`Without a state filter, 'elm' joins 'oak' and 'ash', giving three buyers.`,`CASE returns buyer codes only for paid rows, leaving 'oak' and 'ash' after duplicates and NULLs are excluded.`,`Every paid row contributes 1, including the row without a buyer code, giving 4.`,`Explicit ELSE NULL also excludes other states and leaves two distinct non-NULL buyers.`,`The fallback 'WT' counts as a third distinct value alongside 'oak' and 'ash'.`]}};export{e as default};