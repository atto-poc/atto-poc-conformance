# Grammar corpus

`ATTO_GRAMMAR_CORPUS files=101 gated=64/64 pending_failing=6 compiled_accepted=4/31 failures=0`

| File | Kind | Parses | Where it stops |
| --- | --- | --- | --- |
| `atto-durable-objects.atto/guest/durable_counter.atto` | compiled | no | line 6: `return - 1 ; } ⟦fi⟧` |
| `atto-durable-objects.atto/guest/durable_counter_actor.atto` | compiled | no | line 8: `durable actor Counter as state ⟦count⟧` |
| `atto-durable-objects.atto/guest/durable_queue_actor.atto` | compiled | no | line 16: `durable actor TenantQueue as state ⟦running⟧` |
| `atto-durable-objects.atto/guest/tip/durable_counter.atto` | compiled | yes |  |
| `atto-durable-objects.atto/guest/tip/durable_counter_actor.atto` | compiled | no | line 6: `durable actor Counter as state ⟦count⟧` |
| `atto-durable-objects.atto/src/durable/contracts.atto` | pending (atto-poc/atto-durable-objects.atto#30) | no | line 25: `. Epoch presented ) { ⟦super⟧` |
| `atto-durable-objects.atto/src/durable/counter.atto` | pending (atto-poc/atto-durable-objects.atto#30, #31) | no | line 139: `const ids . OperationId operation ⟦;⟧` |
| `atto-durable-objects.atto/src/durable/directory.atto` | pending (atto-poc/atto-durable-objects.atto#30) | no | line 33: `const ids . DurableObjectId target ⟦;⟧` |
| `atto-durable-objects.atto/src/durable/ids.atto` | gated | yes |  |
| `atto-durable-objects.atto/src/durable/lock_queue.atto` | pending (atto-poc/atto-durable-objects.atto#30) | no | line 43: `pub final ids . ExecutionKey ⟦actor⟧` |
| `atto-durable-objects.atto/src/durable/storage.atto` | gated | yes |  |
| `atto-durable-objects.atto/src/durable/wire.atto` | gated | yes |  |
| `atto-durable-objects.atto/src/main.atto` | pending (atto-poc/atto-durable-objects.atto#30) | no | line 35: `/ durable / wire ; ⟦#![⟧` |
| `atto-durable-objects.atto/tests/scenarios/durable_tip_self_test.atto` | pending (atto-poc/atto-durable-objects.atto#30, #31) | no | line 114: `. TenantId tenant , u64 ⟦actor⟧` |
| `atto-pingora-clone.atto/guest/v0/main.atto` | compiled | yes |  |
| `atto-pingora-clone.atto/src/gap-fill.atto` | gated | yes |  |
| `atto-pingora-clone.atto/src/limits.atto` | gated | yes |  |
| `atto-pingora-clone.atto/src/main.atto` | gated | yes |  |
| `atto-pingora-clone.atto/src/policy.atto` | gated | yes |  |
| `atto-pingora-clone.atto/src/pool.atto` | gated | yes |  |
| `atto-pingora-clone.atto/src/wire.atto` | gated | yes |  |
| `atto-pingora-clone.atto/tests/scenarios/features.atto` | gated | yes |  |
| `atto-pingora-clone.atto/tests/scenarios/pool_expiry.atto` | gated | yes |  |
| `atto-pingora-clone.atto/tests/scenarios/tip_self_test.atto` | gated | yes |  |
| `atto-streaming-graph.atto/bench/workload.atto` | gated | yes |  |
| `atto-streaming-graph.atto/docs/evidence.atto` | gated | yes |  |
| `atto-streaming-graph.atto/formal/invariants.atto` | gated | yes |  |
| `atto-streaming-graph.atto/src/adapters.atto` | gated | yes |  |
| `atto-streaming-graph.atto/src/checkpoint_view.atto` | gated | yes |  |
| `atto-streaming-graph.atto/src/graph_domain.atto` | gated | yes |  |
| `atto-streaming-graph.atto/src/main.atto` | compiled | no | line 33: `; } fnc contains ( ⟦borrow!⟧` |
| `atto-streaming-graph.atto/src/operators.atto` | gated | yes |  |
| `atto-streaming-graph.atto/src/oracle.atto` | gated | yes |  |
| `atto-streaming-graph.atto/src/shapes.atto` | gated | yes |  |
| `atto-streaming-graph.atto/tests/scenarios/streaming_graph_fixture.atto` | gated | yes |  |
| `atto-kafka-clone.atto/guest/kafka_native_async_frame_preflight.atto` | compiled | no | line 10: `chunk . size > remaining ⟦;⟧` |
| `atto-kafka-clone.atto/guest/kafka_partition_stdio.atto` | compiled | no | line 9: `define actor KafkaPartitionActor as ⟦let⟧` |
| `atto-kafka-clone.atto/guest/partition_actor_smoke.atto` | compiled | no | line 7: `define actor KafkaPartitionSmoke as ⟦let⟧` |
| `atto-kafka-clone.atto/guest/partition_scalar_smoke.atto` | compiled | no | line 6: `; if offset == 41 ⟦;⟧` |
| `atto-kafka-clone.atto/src/admin/topics.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/broker.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/controller/raft.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/groups/coordinator.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/main.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/partition/follower.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/partition/leader.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/partition/log.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/partition/stdio_bridge.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/protocol/records.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/protocol/wire.atto` | gated | yes |  |
| `atto-kafka-clone.atto/src/transactions/coordinator.atto` | gated | yes |  |
| `atto-kafka-clone.atto/tests/native/net_actor_reject.atto` | compiled | no | line 4: `define actor Counter as ⟦{⟧` |
| `atto-kafka-clone.atto/tests/native/scalar_exact_source.atto` | compiled | no | line 3: `define pub ⟦fnc⟧` |
| `atto-kafka-clone.atto/tests/native_actor_isolation_guest.atto` | compiled | no | line 10: `) ; fi self . ⟦end⟧` |
| `atto-kafka-clone.atto/tests/scenarios/kafka_tip_self_test.atto` | gated | yes |  |
| `atto-orleans-demo.atto/src/gap-fill.atto` | gated | yes |  |
| `atto-orleans-demo.atto/src/grains.atto` | gated | yes |  |
| `atto-orleans-demo.atto/src/identity.atto` | gated | yes |  |
| `atto-orleans-demo.atto/src/main.atto` | gated | yes |  |
| `atto-orleans-demo.atto/src/ontology.atto` | gated | yes |  |
| `atto-orleans-demo.atto/src/silo.atto` | gated | yes |  |
| `atto-orleans-demo.atto/src/store.atto` | gated | yes |  |
| `atto-orleans-demo.atto/tests/scenarios/features.atto` | gated | yes |  |
| `atto-orleans-demo.atto/tests/scenarios/globals.atto` | gated | yes |  |
| `atto-orleans-demo.atto/tests/scenarios/orleans_fixture.atto` | gated | yes |  |
| `atto-orleans-demo.atto/tests/scenarios/tuples.atto` | gated | yes |  |
| `atto-saga-engine.atto/src/main.atto` | compiled | no | line 29: `void { if ! ok ⟦;⟧` |
| `atto-saga-engine.atto/tip/coordinator.atto` | gated | yes |  |
| `atto-saga-engine.atto/tip/main.atto` | gated | yes |  |
| `atto-saga-engine.atto/tip/parity_test.atto` | gated | yes |  |
| `atto-saga-engine.atto/tip/participants.atto` | gated | yes |  |
| `atto-saga-engine.atto/tip/policies.atto` | gated | yes |  |
| `atto-saga-engine.atto/tip/saga.atto` | gated | yes |  |
| `atto-event-sourcing.atto/src/main.atto` | compiled | no | line 2: `{ if state == 4 ⟦;⟧` |
| `atto-event-sourcing.atto/tip/cart.atto` | gated | yes |  |
| `atto-event-sourcing.atto/tip/main.atto` | gated | yes |  |
| `atto-event-sourcing.atto/tip/parity_test.atto` | gated | yes |  |
| `atto-event-sourcing.atto/tip/schema.atto` | gated | yes |  |
| `atto-event-sourcing.atto/tip/stream.atto` | gated | yes |  |
| `atto-stdio-cli-demo.atto/src/actor_pipeline.atto` | compiled | no | line 14: `) using state . write ⟦{⟧` |
| `atto-stdio-cli-demo.atto/src/actors.atto` | compiled | no | line 6: `. SQLiteService > db , ⟦take!⟧` |
| `atto-stdio-cli-demo.atto/src/batch_data.atto` | compiled | no | line 6: `pub module batch_data as pub ⟦define⟧` |
| `atto-stdio-cli-demo.atto/src/batched.atto` | compiled | no | line 57: `level , bool matched_only , ⟦take!⟧` |
| `atto-stdio-cli-demo.atto/src/capabilities.atto` | compiled | yes |  |
| `atto-stdio-cli-demo.atto/src/common.atto` | compiled | no | line 8: `pub module demo as pub ⟦define⟧` |
| `atto-stdio-cli-demo.atto/src/flow.atto` | compiled | no | line 34: `level , bool matched_only , ⟦take!⟧` |
| `atto-stdio-cli-demo.atto/src/functional.atto` | compiled | no | line 26: `level , bool matched_only , ⟦take!⟧` |
| `atto-stdio-cli-demo.atto/src/gap-fill.atto` | gated | yes |  |
| `atto-stdio-cli-demo.atto/src/hosted.atto` | compiled | no | line 8: `} pub fnc seed ( ⟦borrow!⟧` |
| `atto-stdio-cli-demo.atto/src/latest-idioms.atto` | gated | yes |  |
| `atto-stdio-cli-demo.atto/src/pipeline_support.atto` | compiled | no | line 6: `pub module support as pub ⟦define⟧` |
| `atto-stdio-cli-demo.atto/src/rx.atto` | compiled | no | line 27: `level , bool matched_only , ⟦take!⟧` |
| `atto-stdio-cli-demo.atto/src/select-plan.atto` | compiled | yes |  |
| `atto-stdio-cli-demo.atto/src/select.atto` | compiled | no | line 8: `> , String > > ⟦fair⟧` |
| `atto-stdio-cli-demo.atto/src/services.atto` | compiled | no | line 9: `pub module services as pub ⟦define⟧` |
| `atto-stdio-cli-demo.atto/src/tasks.atto` | compiled | no | line 7: `. SQLiteService > db , ⟦take!⟧` |
| `atto-stdio-cli-demo.atto/verification/common_contracts.atto` | gated | yes |  |
| `atto-stdio-cli-demo.atto/verification/json_text_object.atto` | gated | yes |  |
| `atto-stdio-cli-demo.atto/verification/log_cursor.atto` | gated | yes |  |
| `atto-stdio-cli-demo.atto/verification/structured_lookup_tasks.atto` | gated | yes |  |
| `atto-stdio-cli-demo.atto/verification/typed_request_reply.atto` | gated | yes |  |
