-- KEYS[1] = inventory key
-- KEYS[2] = claimed users set
-- ARGV[1] = userId

local inventory = tonumber(redis.call("GET", KEYS[1]) or "0")

-- Sold out
if inventory <= 0 then
  return "SOLD_OUT"
end

-- Already claimed
if redis.call("SISMEMBER", KEYS[2], ARGV[1]) == 1 then
  return "ALREADY_CLAIMED"
end

-- Success path
redis.call("DECR", KEYS[1])
redis.call("SADD", KEYS[2], ARGV[1])

return "SUCCESS"
