# Bounded supervision foundation

Three serialized worker objects exercise one-for-one restart, two-restart lifetime budget, one pending request per worker, monotonically increasing request IDs, stale completion/failure rejection and terminal accounting. The fixture is not a real actor scheduler, cluster, transport or virtual-clock restart window. Solver obligations cover the failure transition only. Hosted guest execution required.
