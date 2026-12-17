# JVM 与 JUC 题目核对资料

这 40 道练习题围绕 Java 后端面试常见考点编写，题干、选项和案例均经过改编或自行设计，没有可核实的企业面试场次归属。题号与源码中的 `jvm_001`、`juc_001` 等 ID 对应。表中列出原理和实现细节的核对资料，便于答错后查阅。

## JVM

| 题号 | 复习重点 | 对照资料 |
| --- | --- | --- |
| 001、002 | 运行时数据区、栈帧、栈深度上限 | [JVMS 第 2 章，§2.5 与 §2.6](https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-2.html#jvms-2.5) |
| 003、018 | 元空间、类元数据与类卸载条件 | [Oracle 内存排查指南](https://docs.oracle.com/en/java/javase/17/troubleshoot/troubleshooting-memory-leaks.html)、[JLS §12.7](https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html#jls-12.7) |
| 004、006、007 | 对象创建、连接、初始化与常量访问 | [JLS 第 12 章，§12.3 至 §12.5](https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html#jls-12.3) |
| 005 | 传统对象头与锁状态 | [HotSpot 8u 的 markOop 位布局](https://github.com/openjdk/jdk8u/blob/master/hotspot/src/share/vm/oops/markOop.hpp) |
| 008、015、016 | 默认双亲委派、SPI 服务发现、业务类隔离 | [ClassLoader](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/ClassLoader.html)、[ServiceLoader](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ServiceLoader.html)、[Tomcat 9 类加载顺序](https://tomcat.apache.org/tomcat-9.0-doc/class-loader-howto.html) |
| 009–011 | 从根开始标记、并发期间的引用变化、SATB 写前屏障 | [CMS 标记与重新标记](https://docs.oracle.com/javase/8/docs/technotes/guides/vm/gctuning/cms.html)、[G1 的初始快照](https://docs.oracle.com/en/java/javase/17/gctuning/garbage-first-g1-garbage-collector1.html)、[OpenJDK 屏障代码注释](https://github.com/openjdk/jdk11u/blob/master/src/hotspot/share/gc/shared/cardTableBarrierSet.cpp) |
| 012–014 | CMS 的暂停、G1 记忆集、JDK 17 中的 ZGC 读屏障 | [JDK 8 CMS](https://docs.oracle.com/javase/8/docs/technotes/guides/vm/gctuning/cms.html)、[G1 Remembered Set](https://docs.oracle.com/en/java/javase/20/gctuning/garbage-first-g1-garbage-collector1.html)、[ZGC 地址检查](https://github.com/openjdk/jdk17u/blob/master/src/hotspot/share/gc/z/zAddress.inline.hpp)与[读屏障实现](https://github.com/openjdk/jdk17u/blob/master/src/hotspot/share/gc/z/zBarrier.inline.hpp) |
| 017、019、020 | 堆参数、子列表对原列表的引用、直接缓冲区容量 | [java 命令参数](https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html)、[ArrayList.SubList](https://github.com/openjdk/jdk17u/blob/master/src/java.base/share/classes/java/util/ArrayList.java)、[Bits.reserveMemory](https://github.com/openjdk/jdk17u/blob/master/src/java.base/share/classes/java/nio/Bits.java) |

## JUC

| 题号 | 复习重点 | 对照资料 |
| --- | --- | --- |
| 001、002、017 | 监视器竞争、线程状态、可见性及安全发布 | [Thread.State](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Thread.State.html)、[JLS §17.4.5 的 happens-before 关系](https://docs.oracle.com/javase/specs/jls/se17/html/jls-17.html#jls-17.4.5) |
| 003、015 | 原子比较更新与版本戳 | [AtomicInteger](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)、[AtomicStampedReference](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/atomic/AtomicStampedReference.html) |
| 004、005、019 | 构造参数、任务排队、扩容和拒绝策略 | [ThreadPoolExecutor](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html) |
| 006、007 | 重入次数和一次性门闩 | [ReentrantLock](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html)、[CountDownLatch](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CountDownLatch.html) |
| 008、018 | 弱引用键与工作线程清理 | [ThreadLocalMap.Entry 实现](https://github.com/openjdk/jdk8u/blob/master/jdk/src/share/classes/java/lang/ThreadLocal.java)、[ThreadLocal.remove](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/ThreadLocal.html) |
| 009–011 | JDK 8 HotSpot 的偏向、栈锁与监视器膨胀 | [偏向锁撤销与重偏向](https://github.com/openjdk/jdk8u/blob/master/hotspot/src/share/vm/runtime/biasedLocking.cpp)、[同步器 slow_enter 与 inflate](https://github.com/openjdk/jdk8u/blob/master/hotspot/src/share/vm/runtime/synchronizer.cpp) |
| 012–014 | AQS 队列、独占与共享状态 | [AQS 源码](https://github.com/openjdk/jdk8u/blob/master/jdk/src/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)、[可重入锁源码](https://github.com/openjdk/jdk8u/blob/master/jdk/src/share/classes/java/util/concurrent/locks/ReentrantLock.java)、[门闩源码](https://github.com/openjdk/jdk8u/blob/master/jdk/src/share/classes/java/util/concurrent/CountDownLatch.java) |
| 016、020 | 空桶和链表桶的更新方式、树化与扩容判断 | [OpenJDK 8u 的 ConcurrentHashMap](https://github.com/openjdk/jdk8u/blob/master/jdk/src/share/classes/java/util/concurrent/ConcurrentHashMap.java) |

### 两个容易记混的版本细节

- 第 009–011 题限定了 JDK 8 HotSpot。偏向、轻量级、重量级说明不同竞争条件下的实现路径，程序执行时可以跳过其中的阶段。
- 第 020 题限定单线程向已有链表桶插入新键。阅读 `putVal` 时，先跟踪 `binCount` 对插入前链长的计数，再看 `treeifyBin` 如何判断数组长度。原链已有 8 个节点，再添加一个新键会触发检查。此时数组长度为 32，低于阈值 64，所以先尝试扩容。
