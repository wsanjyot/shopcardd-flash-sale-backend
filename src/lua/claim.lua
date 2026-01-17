-- KEYS[1] = inventory key
-- KEYS[2] = claimed users set
-- ARGV[1] = user_id

local inventory = tonumber(redis.call("GET", KEYS[1]))

-- No inventory key (deal not initialized)
if not inventory then
  return { err = "DEAL_NOT_FOUND" }
end

-- User already claimed
if redis.call("SISMEMBER", KEYS[2], ARGV[1]) == 1 then
  return { err = "ALREADY_CLAIMED" }
end

-- Sold out
if inventory <= 0 then
  return { err = "SOLD_OUT" }
end

-- Perform claim
redis.call("DECR", KEYS[1])
redis.call("SADD", KEYS[2], ARGV[1])

return { ok = "CLAIMED" }
