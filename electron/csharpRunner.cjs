const { spawn, execFile } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const RUNNER_DIR = path.join(os.tmpdir(), 'algocraft-csharp-runner');
const CSPROJ_PATH = path.join(RUNNER_DIR, 'Runner.csproj');
const PROGRAM_PATH = path.join(RUNNER_DIR, 'Program.cs');
const SOLUTION_PATH = path.join(RUNNER_DIR, 'Solution.cs');

let cachedDotnetInfo = null;
let hasRestored = false;

function detectDotnet() {
  return new Promise((resolve) => {
    if (cachedDotnetInfo) {
      resolve(cachedDotnetInfo);
      return;
    }
    execFile('dotnet', ['--version'], { timeout: 5000 }, (err, stdout) => {
      if (err || !stdout) {
        cachedDotnetInfo = { available: false, version: null, tfm: 'net8.0' };
        resolve(cachedDotnetInfo);
        return;
      }
      const version = stdout.trim();
      const majorMatch = version.match(/^(\d+)\./);
      const major = majorMatch ? parseInt(majorMatch[1], 10) : 8;
      const tfm = `net${major}.0`;
      cachedDotnetInfo = { available: true, version, tfm };
      resolve(cachedDotnetInfo);
    });
  });
}

function ensureProject(tfm) {
  if (!fs.existsSync(RUNNER_DIR)) {
    fs.mkdirSync(RUNNER_DIR, { recursive: true });
  }
  const csprojContent = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>${tfm}</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>disable</Nullable>
    <LangVersion>latest</LangVersion>
  </PropertyGroup>
</Project>
`;
  const existing = fs.existsSync(CSPROJ_PATH) ? fs.readFileSync(CSPROJ_PATH, 'utf8') : '';
  if (existing !== csprojContent) {
    fs.writeFileSync(CSPROJ_PATH, csprojContent, 'utf8');
    hasRestored = false;
  }
}

function buildSharedHelpers() {
  return `using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.Json;

public class ListNode
{
    public int val;
    public ListNode next;
    public ListNode(int val = 0, ListNode next = null)
    {
        this.val = val;
        this.next = next;
    }
}

public class TreeNode
{
    public int val;
    public TreeNode left;
    public TreeNode right;
    public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null)
    {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

public static class TestHelpers
{
    public static ListNode BuildList(int[] values)
    {
        var dummy = new ListNode(0);
        var curr = dummy;
        foreach (var v in values)
        {
            curr.next = new ListNode(v);
            curr = curr.next;
        }
        return dummy.next;
    }

    public static ListNode BuildCycleList(int[] values, int pos)
    {
        if (values.Length == 0) return null;
        var nodes = values.Select(v => new ListNode(v)).ToArray();
        for (int i = 0; i < nodes.Length - 1; i++) nodes[i].next = nodes[i + 1];
        if (pos >= 0 && pos < nodes.Length) nodes[^1].next = nodes[pos];
        return nodes[0];
    }

    public static int[] ListToArray(ListNode head, int maxLen = 200)
    {
        var res = new List<int>();
        var curr = head;
        while (curr != null && res.Count < maxLen)
        {
            res.Add(curr.val);
            curr = curr.next;
        }
        return res.ToArray();
    }

    public static TreeNode BuildTree(int?[] values)
    {
        if (values == null || values.Length == 0 || values[0] == null) return null;
        var root = new TreeNode(values[0].Value);
        var q = new Queue<TreeNode>();
        q.Enqueue(root);
        int i = 1;
        while (q.Count > 0 && i < values.Length)
        {
            var node = q.Dequeue();
            if (i < values.Length && values[i] != null)
            {
                node.left = new TreeNode(values[i].Value);
                q.Enqueue(node.left);
            }
            i++;
            if (i < values.Length && values[i] != null)
            {
                node.right = new TreeNode(values[i].Value);
                q.Enqueue(node.right);
            }
            i++;
        }
        return root;
    }

    public static string Fmt(object obj)
    {
        if (obj == null) return "null";
        if (obj is bool b) return b ? "true" : "false";
        if (obj is int[] arr) return "[" + string.Join(", ", arr) + "]";
        if (obj is string[] sarr) return "[" + string.Join(", ", sarr.Select(s => "\\"" + s + "\\"")) + "]";
        if (obj is int[][] jagged) return "[" + string.Join(", ", jagged.Select(a => Fmt(a))) + "]";
        if (obj is IList<IList<int>> ll) return "[" + string.Join(", ", ll.Select(l => "[" + string.Join(", ", l) + "]")) + "]";
        if (obj is IList<IList<string>> sl) return "[" + string.Join(", ", sl.Select(l => "[" + string.Join(", ", l.Select(x => "\\"" + x + "\\"")) + "]")) + "]";
        if (obj is IList<int> li) return "[" + string.Join(", ", li) + "]";
        if (obj is IList<string> ls) return "[" + string.Join(", ", ls.Select(x => "\\"" + x + "\\"")) + "]";
        return obj.ToString();
    }

    public static bool IntArrayEq(int[] a, int[] b) => a != null && b != null && a.SequenceEqual(b);

    public static bool JaggedIntEq(int[][] a, int[][] b)
    {
        if (a == null || b == null || a.Length != b.Length) return false;
        for (int i = 0; i < a.Length; i++)
            if (!a[i].SequenceEqual(b[i])) return false;
        return true;
    }

    public static bool UnorderedNestedIntEq(IList<IList<int>> a, int[][] b)
    {
        if (a == null || b == null || a.Count != b.Length) return false;
        var normA = a.Select(x => string.Join(",", x.OrderBy(v => v))).OrderBy(s => s).ToArray();
        var normB = b.Select(x => string.Join(",", x.OrderBy(v => v))).OrderBy(s => s).ToArray();
        return normA.SequenceEqual(normB);
    }

    public static bool UnorderedNestedStringEq(IList<IList<string>> a, string[][] b)
    {
        if (a == null || b == null || a.Count != b.Length) return false;
        var normA = a.Select(x => string.Join("|", x.OrderBy(v => v, StringComparer.Ordinal))).OrderBy(s => s, StringComparer.Ordinal).ToArray();
        var normB = b.Select(x => string.Join("|", x.OrderBy(v => v, StringComparer.Ordinal))).OrderBy(s => s, StringComparer.Ordinal).ToArray();
        return normA.SequenceEqual(normB);
    }

    public static bool ExactNestedIntEq(IList<IList<int>> a, int[][] b)
    {
        if (a == null || b == null || a.Count != b.Length) return false;
        for (int i = 0; i < a.Count; i++)
            if (!a[i].SequenceEqual(b[i])) return false;
        return true;
    }
}

public class TestResultItem
{
    public string name { get; set; }
    public string input { get; set; }
    public string expected { get; set; }
    public string actual { get; set; }
    public bool passed { get; set; }
    public double elapsedMs { get; set; }
    public string stdout { get; set; }
    public string error { get; set; }
}
`;
}

function runProcessWithTimeout(cmd, args, cwd, timeoutMs = 15000) {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd, windowsHide: true });
    let stdout = '';
    let stderr = '';
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      try {
        child.kill('SIGKILL');
      } catch (_) {
        // ignore
      }
    }, timeoutMs);

    child.stdout.on('data', (d) => {
      stdout += d.toString('utf8');
    });
    child.stderr.on('data', (d) => {
      stderr += d.toString('utf8');
    });

    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ code, stdout, stderr, timedOut });
    });

    child.on('error', (err) => {
      clearTimeout(timer);
      resolve({ code: -1, stdout, stderr: err.message, timedOut: false });
    });
  });
}

async function runCSharpTests({ userCode, harnessBody }) {
  const info = await detectDotnet();
  if (!info.available) {
    return {
      ok: false,
      stage: 'environment',
      error: '.NET SDK (dotnet) не найден в PATH. Установите .NET SDK 8+ для запуска и проверки C# решений.',
      results: [],
    };
  }

  try {
    ensureProject(info.tfm);

    const userSource = `using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

${userCode}
`;

    const programSource = `${buildSharedHelpers()}

public class Program
{
    public static void Main()
    {
        var results = new List<TestResultItem>();
        var origOut = Console.Out;

        void RunCase(string name, string inputDesc, string expectedDesc, Func<(bool passed, string actual)> fn)
        {
            var sw = new StringWriter();
            Console.SetOut(sw);
            var watch = Stopwatch.StartNew();
            try
            {
                var (passed, actual) = fn();
                watch.Stop();
                Console.SetOut(origOut);
                results.Add(new TestResultItem
                {
                    name = name,
                    input = inputDesc,
                    expected = expectedDesc,
                    actual = actual,
                    passed = passed,
                    elapsedMs = Math.Round(watch.Elapsed.TotalMilliseconds, 3),
                    stdout = sw.ToString().Trim(),
                    error = null
                });
            }
            catch (Exception ex)
            {
                watch.Stop();
                Console.SetOut(origOut);
                results.Add(new TestResultItem
                {
                    name = name,
                    input = inputDesc,
                    expected = expectedDesc,
                    actual = "Exception",
                    passed = false,
                    elapsedMs = Math.Round(watch.Elapsed.TotalMilliseconds, 3),
                    stdout = sw.ToString().Trim(),
                    error = ex.GetType().Name + ": " + ex.Message
                });
            }
        }

${harnessBody}

        Console.SetOut(origOut);
        Console.WriteLine("___ALGOCRAFT_JSON_START___");
        Console.WriteLine(JsonSerializer.Serialize(results));
        Console.WriteLine("___ALGOCRAFT_JSON_END___");
    }
}
`;

    fs.writeFileSync(SOLUTION_PATH, userSource, 'utf8');
    fs.writeFileSync(PROGRAM_PATH, programSource, 'utf8');

    const buildArgs = ['build', '--nologo', '-v', 'quiet'];
    if (hasRestored) buildArgs.push('--no-restore');

    const buildRes = await runProcessWithTimeout('dotnet', buildArgs, RUNNER_DIR, 25000);
    if (buildRes.code !== 0) {
      if (hasRestored) {
        // Retry once with restore in case cache got cleaned
        hasRestored = false;
        const retryBuild = await runProcessWithTimeout('dotnet', ['build', '--nologo', '-v', 'quiet'], RUNNER_DIR, 25000);
        if (retryBuild.code !== 0) {
          const cleanErr = formatCompileErrors(retryBuild.stdout + '\n' + retryBuild.stderr);
          return { ok: false, stage: 'compile', error: cleanErr, results: [] };
        }
        hasRestored = true;
      } else {
        const cleanErr = formatCompileErrors(buildRes.stdout + '\n' + buildRes.stderr);
        return { ok: false, stage: 'compile', error: cleanErr, results: [] };
      }
    } else {
      hasRestored = true;
    }

    const dllPath = path.join(RUNNER_DIR, 'bin', 'Debug', info.tfm, 'Runner.dll');
    const execRes = await runProcessWithTimeout('dotnet', [dllPath], RUNNER_DIR, 8000);

    if (execRes.timedOut) {
      return {
        ok: false,
        stage: 'runtime',
        error: 'Превышен лимит времени (Time Limit Exceeded > 8 сек). Проверьте, нет ли бесконечного цикла.',
        results: [],
      };
    }

    const startMarker = '___ALGOCRAFT_JSON_START___';
    const endMarker = '___ALGOCRAFT_JSON_END___';
    const startIdx = execRes.stdout.indexOf(startMarker);
    const endIdx = execRes.stdout.indexOf(endMarker);

    if (startIdx === -1 || endIdx === -1) {
      return {
        ok: false,
        stage: 'runtime',
        error: (execRes.stderr || execRes.stdout || 'Неожиданная ошибка выполнения').trim(),
        results: [],
      };
    }

    const jsonText = execRes.stdout.slice(startIdx + startMarker.length, endIdx).trim();
    const results = JSON.parse(jsonText);
    const allPassed = results.length > 0 && results.every((r) => r.passed);

    return {
      ok: allPassed,
      stage: 'done',
      error: null,
      results,
      dotnetVersion: info.version,
    };
  } catch (err) {
    return {
      ok: false,
      stage: 'internal',
      error: err.message || String(err),
      results: [],
    };
  }
}

async function runCSharpSnippet({ code }) {
  const info = await detectDotnet();
  if (!info.available) {
    return {
      ok: false,
      output: '',
      error: '.NET SDK (dotnet) не найден в PATH.',
    };
  }

  try {
    ensureProject(info.tfm);
    fs.writeFileSync(SOLUTION_PATH, '// playground mode\n', 'utf8');
    fs.writeFileSync(PROGRAM_PATH, code, 'utf8');

    const buildArgs = ['build', '--nologo', '-v', 'quiet'];
    if (hasRestored) buildArgs.push('--no-restore');
    const buildRes = await runProcessWithTimeout('dotnet', buildArgs, RUNNER_DIR, 25000);
    if (buildRes.code !== 0) {
      return {
        ok: false,
        output: '',
        error: formatCompileErrors(buildRes.stdout + '\n' + buildRes.stderr),
      };
    }
    hasRestored = true;

    const dllPath = path.join(RUNNER_DIR, 'bin', 'Debug', info.tfm, 'Runner.dll');
    const execRes = await runProcessWithTimeout('dotnet', [dllPath], RUNNER_DIR, 8000);
    if (execRes.timedOut) {
      return {
        ok: false,
        output: execRes.stdout,
        error: 'Превышен лимит времени (> 8 сек).',
      };
    }
    return {
      ok: execRes.code === 0,
      output: execRes.stdout.trim(),
      error: execRes.stderr.trim() || null,
    };
  } catch (err) {
    return { ok: false, output: '', error: err.message || String(err) };
  }
}

function formatCompileErrors(raw) {
  const seen = new Set();
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => {
      if (!l) return false;
      if (/^(Сборка не выполнена|Build FAILED|Ошибка сборки|Предупреждений:|Ошибок:|Прошло времени|\d+\s+Warning|\d+\s+Error|Time Elapsed)/i.test(l)) {
        return false;
      }
      if (l.includes('Program.cs') && l.includes('warning CS')) return false;
      return true;
    });

  const cleaned = [];
  for (const line of lines) {
    let formatted = line;
    const match = line.match(/Solution\.cs\((\d+),(\d+)\):\s*(.+?)(?:\s*\[.+\])?$/);
    if (match) {
      const adjLine = Math.max(1, parseInt(match[1], 10) - 5);
      formatted = `Строка ${adjLine}, столбец ${match[2]}: ${match[3]}`;
    } else {
      formatted = line.replace(/\s*\[.+?Runner\.csproj\]$/, '');
    }
    if (!seen.has(formatted)) {
      seen.add(formatted);
      cleaned.push(formatted);
    }
  }

  return cleaned.slice(0, 12).join('\n') || raw.trim();
}

module.exports = {
  detectDotnet,
  runCSharpTests,
  runCSharpSnippet,
};
