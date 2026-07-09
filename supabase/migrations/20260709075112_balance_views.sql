create view account_balances as
select
  a.id as account_id,
  a.workspace_id,
  a.initial_balance
    + coalesce(sum(case when t.type = 'ingreso' then t.amount
                         when t.type = 'egreso' then -t.amount
                         when t.type = 'pago_tarjeta' then -t.amount
                         else 0 end), 0) as current_balance
from accounts a
left join transactions t on t.account_id = a.id
group by a.id;

create view card_balances as
select
  c.id as card_id,
  c.workspace_id,
  c.credit_limit,
  coalesce(sum(case when t.type = 'egreso' then t.amount
                     when t.type = 'pago_tarjeta' then -t.amount
                     else 0 end), 0) as current_balance
from cards c
left join transactions t on t.card_id = c.id
group by c.id;
