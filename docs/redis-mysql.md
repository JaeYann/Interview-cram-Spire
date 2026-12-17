# Redis 与 MySQL 题目查证指南

这 40 道题按 Java 后端常见面试考点编写。题干、选项和案例为本游戏设计，未标注未经核实的公司或面试场次。下表按题号列出核对原理、复习细节所用的文档与源码。

## Redis

| 题号 | 复习重点 | 参考资料 |
| --- | --- | --- |
| 001–003 | SDS 长度、跳表与字典、紧凑编码的反向遍历 | [SDS](https://redis.io/docs/latest/operate/oss_and_stack/reference/internals/internals-sds/) · [有序集合实现](https://github.com/redis/redis/blob/7.2/src/t_zset.c) · [ziplist](https://github.com/redis/redis/blob/6.2/src/ziplist.c) · [listpack](https://github.com/redis/redis/blob/7.2/src/listpack.c) |
| 004 | 多路复用、网络读写与命令执行的边界 | [事件循环](https://github.com/redis/redis/blob/6.2/src/ae.c) · [网络处理](https://github.com/redis/redis/blob/6.2/src/networking.c) · [Redis 6.2 配置](https://github.com/redis/redis/blob/6.2/redis.conf) |
| 005、015 | 快照、命令重放与混合持久化 | [Redis 持久化](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/) · [Redis 6.2 的 aof-use-rdb-preamble](https://github.com/redis/redis/blob/6.2/redis.conf#L1252-L1261) |
| 006–007 | 过期检查与内存淘汰的区别 | [EXPIRE](https://redis.io/docs/latest/commands/expire/) · [Redis 6.2 的八种策略](https://github.com/redis/redis/blob/6.2/redis.conf#L924-L948) · [新版淘汰策略](https://redis.io/docs/latest/develop/reference/eviction/) |
| 008–011 | 大键与热键、穿透、击穿、雪崩 | [大键与热键的诊断](https://help.aliyun.com/zh/redis/user-guide/identify-and-handle-large-keys-and-hotkeys/) · [布隆过滤器](https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/) · [并发加载与分散过期时间](https://redis.io/blog/cache-layer-architecture-guide/) |
| 012–014 | 异步复制、哨兵投票、哈希槽 | [复制](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/) · [Sentinel](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/) · [Cluster 规范](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) |
| 016–020 | 加锁与解锁的原子性、租期、栅栏令牌与故障转移 | [SET](https://redis.io/docs/latest/commands/set/) · [Redis 分布式锁](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/) · [Redisson 锁与同步器](https://redisson.pro/docs/data-and-services/locks-and-synchronizers/) |

第 007 题的八种策略以 Redis 6.2 为准，包含 `noeviction`、`volatile-ttl`，以及 `allkeys-` 或 `volatile-` 分别搭配 `lru`、`lfu`、`random` 的六种组合。第 015 题使用 6.2 的单文件混合 AOF 格式。第 020 题描述直接使用单主节点的 SET 命令，未启用额外的副本同步确认机制。

## MySQL

除非题目另有说明，事务、锁和索引案例按 MySQL 8.4 的 InnoDB 行为理解。索引题区分“能用索引定位”和“优化器实际选择索引”，后者还受数据分布和成本估算影响。

| 题号 | 复习重点 | 参考资料 |
| --- | --- | --- |
| 001–004 | B+ 树、哈希、聚簇与二级索引、覆盖与回表 | [InnoDB 索引物理结构](https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html) · [表空间和 B+ 树](https://dev.mysql.com/blog-archive/innodb-tablespace-space-management/) · [有序树与哈希索引](https://dev.mysql.com/doc/refman/8.4/en/index-btree-hash.html) · [聚簇索引与二级索引](https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html) |
| 005–006、017 | 联合索引、类型转换、索引条件下推 | [联合索引](https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html) · [表达式的类型转换](https://dev.mysql.com/doc/refman/8.4/en/type-conversion.html) · [索引条件下推](https://dev.mysql.com/doc/refman/8.4/en/index-condition-pushdown-optimization.html) |
| 007–011、018 | Undo、四种隔离级别、一致性读与本事务的更新 | [多版本机制](https://dev.mysql.com/doc/refman/8.4/en/innodb-multi-versioning.html) · [隔离级别](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html) · [一致性非锁定读](https://dev.mysql.com/doc/refman/8.4/en/innodb-consistent-read.html) |
| 012–014 | Redo、Binlog、内部两阶段提交与崩溃恢复 | [Redo 日志](https://dev.mysql.com/doc/refman/8.4/en/innodb-redo-log.html) · [二进制日志与 XID](https://dev.mysql.com/doc/refman/8.4/en/binary-log.html) · [InnoDB 恢复流程](https://dev.mysql.com/doc/refman/8.4/en/innodb-recovery.html) |
| 015–016、019–020 | 记录锁、间隙锁、临键锁、死锁预防与诊断 | [InnoDB 锁](https://dev.mysql.com/doc/refman/8.4/en/innodb-locking.html) · [死锁与诊断](https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks.html) · [减少与处理死锁](https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks-handling.html) |
