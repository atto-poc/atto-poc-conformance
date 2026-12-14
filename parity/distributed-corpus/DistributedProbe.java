import java.nio.file.*;
import org.graalvm.polyglot.Context;
public class DistributedProbe {
  static long run(String source) {
    try (Context ctx = Context.newBuilder("ores").allowAllAccess(false).build()) {
      return ctx.eval("ores", source).asLong();
    }
  }
  public static void main(String[] args) throws Exception {
    int failures=0;
    for (String path:args) {
      try {
        long result=run(Files.readString(Path.of(path)));
        if(result!=42) throw new AssertionError("result="+result);
        System.out.println("PASS java "+path);
      } catch(Throwable t) { failures++; System.out.println("FAIL java "+path+" "+t); }
    }
    boolean rejected=false;
    try { run("pub fnc main(): int { return missing_symbol; }"); }
    catch(RuntimeException e) { rejected=true; System.out.println("PASS java negative "+e.getMessage()); }
    if(!rejected||failures!=0) throw new AssertionError("failures="+failures);
  }
}
