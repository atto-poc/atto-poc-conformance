# Two independent token buckets

The guest exercises two serialized bucket objects, distinct logical clocks, saturating refill, invalid-cost and clock-regression rejection. The finite host oracle additionally compares bounded per-key transitions, detects cross-key mutation, and checks cumulative admitted cost. Neither proves actor concurrency or distributed quota consistency. Hosted guest qualification required.
