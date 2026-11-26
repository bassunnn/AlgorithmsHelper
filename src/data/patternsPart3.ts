import { AlgorithmPattern } from '../types';

export const PATTERNS_PART_3: AlgorithmPattern[] = [
  {
    id: 'backtracking',
    order: 9,
    title: 'Перебор комбинаций (Backtracking)',
    englishTitle: 'Backtracking / Recursion',
    fromVideo: true,
    level: 'Средний',
    relatedDS: ['array', 'stack'],
    triggers: [
      '«Сгенерируйте ВСЕ подмножества / перестановки / комбинации / скобки»',
      'Маленький размер входа в ограничениях: n <= 15 или n <= 20!',
      'Судоку, задача о N ферзях, поиск слова в матрице букв',
      'Нужно попробовать вариант → зайти вглубь → откатить выбор (undo)',
    ],
    simple: {
      analogyTitle: 'Лабиринт с клубком ниток Ариадны',
      analogy:
        'Представьте, что вы ищете ВСЕ выходы из лабиринта. На каждой развилке вы делаете шаг в один коридор (Choose), исследуете всё, что за ним (Explore), а затем возвращаетесь назад на развилку, сматывая нитку (Unchoose / откат), чтобы попробовать следующий коридор! Главное правило: когда вы вернулись на развилку, рюкзак должен быть ровно в том же состоянии, что и до шага.',
      realLifeExamples: [
        'Решение Судоку: ставим цифру → если дальше тупик → стираем и пробуем следующую.',
        'Подбор всех вариантов составления букета из доступных цветов.',
        'Генерация всех правильных скобочных последовательностей длины 2n.',
      ],
      keyTakeaway:
        'Весь Backtracking строится на 3 строчках внутри рекурсии: 1) path.Add(choice), 2) Backtrack(...), 3) path.RemoveAt(path.Count - 1)!',
    },
    complex: {
      intuition:
        'Мы неявно обходим «дерево решений» поиском в глубину (DFS), модифицируя единственный общий буфер path (вместо копирования списков на каждом шаге). Когда достигаем базового случая (листа дерева), мы сохраняем КОПИЮ буфера: result.Add(new List<int>(path)). Чтобы избежать дубликатов (например, [1,2] и [2,1] в подмножествах), передаём параметр startIndex.',
      complexityGain: 'Отсечение заведомо плохих веток (Pruning) экономит миллионы проверок. Базовая сложность экспоненциальная: O(2^n · n) для подмножеств и O(n! · n) для перестановок.',
      edgeCases: [
        'Классический баг в C#: написать result.Add(path) вместо result.Add(new List<int>(path))! Тогда в конце все элементы result будут ссылаться на один и тот же ПУСТОЙ список!',
        'Забытый откат (RemoveAt / used[i] = false) после рекурсивного вызова.',
      ],
      csharpTemplate: `// Универсальный шаблон Backtracking на C#
var result = new List<IList<int>>();
var path = new List<int>();

void Dfs(int start)
{
    result.Add(new List<int>(path)); // ОБЯЗАТЕЛЬНО копия!

    for (int i = start; i < nums.Length; i++)
    {
        path.Add(nums[i]);            // 1. Choose (выбрали)
        Dfs(i + 1);                   // 2. Explore (пошли глубже)
        path.RemoveAt(path.Count - 1);// 3. Unchoose (откатили)
    }
}`,
    },
    visualSteps: [
      {
        title: 'Все подмножества для [1, 2]',
        description: 'Начинаем с path = [] → сохраняем []. Добавляем 1 → path = [1] → сохраняем [1].',
        array: [1, 2],
        stack: ['[] ✓', '[1] ✓'],
        pointers: [{ index: 0, label: 'выбрали 1', color: '#38bdf8' }],
        extraNote: 'Спускаемся глубже с start = 1',
      },
      {
        title: 'Добавляем 2, откатываемся, пробуем ветку без 1',
        description: 'path = [1, 2] ✓ → откат 2 → откат 1 → выбираем 2 → path = [2] ✓. Все 4 подмножества готовы!',
        array: [1, 2],
        stack: ['[]', '[1]', '[1, 2]', '[2]'],
        highlights: [{ index: 1, color: '#22c55e' }],
        extraNote: 'Всего 2² = 4 подмножества',
      },
    ],
    problems: [
      {
        id: 'bt-subsets',
        patternId: 'backtracking',
        title: 'Все подмножества (Subsets)',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Meta', 'Amazon'],
        statement:
          'Дан массив уникальных целых чисел nums. Верните все возможные подмножества (включая пустое и весь массив) в любом порядке.',
        constraints: ['1 <= nums.Length <= 10', 'Все числа уникальны'],
        examples: [
          { input: 'nums = [1, 2, 3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]' },
          { input: 'nums = [0]', output: '[[],[0]]' },
        ],
        hints: [
          'На каждом вызове Dfs(start) сразу добавляйте new List<int>(path) в результат.',
          'В цикле от i = start до nums.Length - 1: добавьте nums[i] в path, вызовите Dfs(i + 1), затем удалите последний элемент из path.',
        ],
        starterCode: `public class Solution
{
    public IList<IList<int>> Subsets(int[] nums)
    {
        // Ваш код на C# здесь
        return new List<IList<int>>();
    }
}`,
        solutionCode: `public class Solution
{
    public IList<IList<int>> Subsets(int[] nums)
    {
        var result = new List<IList<int>>();
        var path = new List<int>();

        void Dfs(int start)
        {
            result.Add(new List<int>(path));
            for (int i = start; i < nums.Length; i++)
            {
                path.Add(nums[i]);
                Dfs(i + 1);
                path.RemoveAt(path.Count - 1);
            }
        }

        Dfs(0);
        return result;
    }
}`,
        solutionExplanation: {
          simple: 'Каждый узел дерева решений — готовое подмножество. Чтобы не повторяться, всегда добираем только элементы правее текущего (i + 1).',
          complex: 'Локальная функция void Dfs(int start) в C# элегантно захватывает nums, path и result без передачи лишних параметров.',
          timeComplexity: 'O(n · 2^n)',
          spaceComplexity: 'O(n) стек рекурсии',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Три числа", "nums=[1,2,3]", "8 подмножеств", () => {
            var res = sol.Subsets(new[] { 1, 2, 3 });
            var exp = new[] { Array.Empty<int>(), new[]{1}, new[]{2}, new[]{3}, new[]{1,2}, new[]{1,3}, new[]{2,3}, new[]{1,2,3} };
            return (TestHelpers.UnorderedNestedIntEq(res, exp), TestHelpers.Fmt(res));
        });
        RunCase("Одно число", "nums=[0]", "[[], [0]]", () => {
            var res = sol.Subsets(new[] { 0 });
            var exp = new[] { Array.Empty<int>(), new[]{0} };
            return (TestHelpers.UnorderedNestedIntEq(res, exp), TestHelpers.Fmt(res));
        });`,
      },
      {
        id: 'bt-permutations',
        patternId: 'backtracking',
        title: 'Все перестановки (Permutations)',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Microsoft'],
        statement:
          'Дан массив уникальных целых чисел nums. Верните все возможные перестановки этих чисел в любом порядке.',
        constraints: ['1 <= nums.Length <= 6', 'Все числа уникальны'],
        examples: [
          { input: 'nums = [1, 2, 3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' },
        ],
        hints: [
          'В отличие от подмножеств, здесь важен порядок, поэтому цикл всегда идёт от i = 0 до n - 1.',
          'Заведите массив bool[] used = new bool[nums.Length], чтобы не брать одно и то же число дважды. Не забудьте сбросить used[i] = false при откате!',
        ],
        starterCode: `public class Solution
{
    public IList<IList<int>> Permute(int[] nums)
    {
        // Ваш код на C# здесь
        return new List<IList<int>>();
    }
}`,
        solutionCode: `public class Solution
{
    public IList<IList<int>> Permute(int[] nums)
    {
        var result = new List<IList<int>>();
        var path = new List<int>();
        var used = new bool[nums.Length];

        void Dfs()
        {
            if (path.Count == nums.Length)
            {
                result.Add(new List<int>(path));
                return;
            }
            for (int i = 0; i < nums.Length; i++)
            {
                if (used[i]) continue;
                used[i] = true;
                path.Add(nums[i]);
                Dfs();
                path.RemoveAt(path.Count - 1);
                used[i] = false;
            }
        }

        Dfs();
        return result;
    }
}`,
        solutionExplanation: {
          simple: 'На первую позицию пробуем поставить любое число, на вторую — любое из оставшихся (отмечаем в used[]), и так до конца. Потом возвращаем фишку обратно.',
          complex: 'Базовый случай path.Count == nums.Length сохраняет копию перестановки. Всего n! листьев, на копирование каждого уходит O(n).',
          timeComplexity: 'O(n · n!)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("3 элемента", "nums=[1,2,3]", "6 перестановок", () => {
            var res = sol.Permute(new[] { 1, 2, 3 });
            var ok = res.Count == 6 && res.Select(p => string.Join(",", p)).Distinct().Count() == 6
                     && res.All(p => p.OrderBy(x => x).SequenceEqual(new[] { 1, 2, 3 }));
            return (ok, TestHelpers.Fmt(res));
        });
        RunCase("2 элемента", "nums=[5,9]", "[[5,9],[9,5]]", () => {
            var res = sol.Permute(new[] { 5, 9 });
            var ok = res.Count == 2 && res.Select(p => string.Join(",", p)).Distinct().Count() == 2;
            return (ok, TestHelpers.Fmt(res));
        });`,
      },
    ],
  },
  {
    id: 'trees-pattern',
    order: 10,
    title: 'Деревья (DFS и BFS)',
    englishTitle: 'Trees (DFS / BFS)',
    fromVideo: true,
    level: 'Средний',
    relatedDS: ['bst', 'queue', 'stack'],
    triggers: [
      'Дан TreeNode root — глубина, диаметр, симметричность, сумма пути',
      'Обход по уровням (вид справа, зигзаг, среднее по уровням) → BFS с Queue!',
      'Задача про левое и правое поддерево → Рекурсия DFS!',
      'Бинарное дерево поиска (BST) → In-order обход даёт отсортированный массив!',
    ],
    simple: {
      analogyTitle: 'Директор и два заместителя (Рекурсия DFS) против этажей здания (BFS)',
      analogy:
        'Чтобы посчитать глубину дерева (DFS), директор (корень) не бегает сам по всему дереву! Он просто спрашивает левого зама: «Какая высота у тебя?» и правого зама: «А у тебя?». Получив ответы (например, 3 и 5), директор берёт максимум и прибавляет 1 (себя): 5 + 1 = 6! А если нужно обойти дерево по уровням (BFS) — представьте лифт, который останавливается строго по этажам: сначала этаж 0 (корень), потом все комнаты 1-го этажа, потом 2-го.',
      realLifeExamples: [
        'Подсчёт общего размера папки на диске = размер левой подпапки + правой + текущие файлы (Post-order DFS).',
        'Поиск ближайшего листа к корню (минимальная глубина) — быстрее всего через BFS!',
        'Отражение дерева (Invert Binary Tree) — поменять местами левого и правого детей у каждого узла.',
      ],
      keyTakeaway:
        'Для деревьев всегда задавайте вопрос: «Нужно по уровням → беру Queue (BFS)» или «Нужно собрать ответ из поддеревьев → пишу рекурсию DFS (база: if (node == null))».',
    },
    complex: {
      intuition:
        'Два стиля рекурсии DFS: 1) Bottom-up (Post-order): сначала получаем ответы от left и right, затем комбинируем (высота, диаметр, LCA, баланс). 2) Top-down (Pre-order): проталкиваем состояние сверху вниз (текущая сумма пути, допустимый диапазон (min, max) для BST). Для BFS по уровням ключевой приём — зафиксировать int size = queue.Count перед циклом уровня.',
      complexityGain: 'Каждый узел посещается ровно 1 раз → O(n) по времени; по памяти O(h) для DFS (высота дерева) и O(w) для BFS (максимальная ширина уровня).',
      edgeCases: [
        'Всегда проверяйте if (root == null) в самом начале!',
        'У листа ОБА ребёнка равны null (node.left == null && node.right == null) — важно в задачах про пути от корня до листа!',
      ],
      csharpTemplate: `// 1) DFS Bottom-up (рекурсия)
int Dfs(TreeNode node)
{
    if (node == null) return 0; // базовый случай
    int left = Dfs(node.left);
    int right = Dfs(node.right);
    return 1 + Math.Max(left, right);
}

// 2) BFS по уровням
var queue = new Queue<TreeNode>();
if (root != null) queue.Enqueue(root);
while (queue.Count > 0)
{
    int levelSize = queue.Count; // фиксируем размер этажа!
    for (int i = 0; i < levelSize; i++)
    {
        var cur = queue.Dequeue();
        if (cur.left != null) queue.Enqueue(cur.left);
        if (cur.right != null) queue.Enqueue(cur.right);
    }
}`,
    },
    visualSteps: [
      {
        title: 'BFS по уровням: дерево [3, 9, 20, null, null, 15, 7]',
        description: 'Уровень 0: очередь [3]. Достаём 3, добавляем детей 9 и 20 → результат [[3]].',
        array: [3, 9, 20, 15, 7],
        highlights: [{ index: 0, color: '#38bdf8' }],
        stack: ['Уровень 0: [3]'],
        extraNote: 'В очереди теперь: [9, 20]',
      },
      {
        title: 'Уровень 1 и Уровень 2',
        description: 'Достаём 9 и 20 (добавляем 15, 7), затем достаём 15 и 7 → итого [[3], [9, 20], [15, 7]].',
        array: [3, 9, 20, 15, 7],
        highlights: [
          { index: 1, color: '#22c55e' },
          { index: 2, color: '#22c55e' },
          { index: 3, color: '#a78bfa' },
          { index: 4, color: '#a78bfa' },
        ],
        stack: ['[3]', '[9, 20]', '[15, 7]'],
        extraNote: 'Каждый узел обработан 1 раз за O(n)',
      },
    ],
    problems: [
      {
        id: 'tree-max-depth',
        patternId: 'trees-pattern',
        title: 'Максимальная глубина бинарного дерева (DFS)',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Google', 'Amazon'],
        statement:
          'Дан корень бинарного дерева TreeNode root (класс TreeNode { public int val; public TreeNode left, right; } уже объявлен). Найдите его максимальную глубину — количество узлов на самом длинном пути от корня до самого дальнего листа.',
        constraints: ['0 <= количество узлов <= 10^4'],
        examples: [
          { input: 'root = [3, 9, 20, null, null, 15, 7]', output: '3' },
          { input: 'root = []', output: '0' },
        ],
        hints: [
          'Если root == null, глубина равна 0.',
          'Иначе верните 1 + Math.Max(MaxDepth(root.left), MaxDepth(root.right)).',
        ],
        starterCode: `public class Solution
{
    // TreeNode уже определён: val, left, right
    public int MaxDepth(TreeNode root)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int MaxDepth(TreeNode root)
    {
        if (root == null) return 0;
        return 1 + Math.Max(MaxDepth(root.left), MaxDepth(root.right));
    }
}`,
        solutionExplanation: {
          simple: 'Спрашиваем глубину у левой ветки и у правой ветки, берём большую и прибавляем 1 за текущий узел.',
          complex: 'Классический Post-order DFS. В худшем случае (вырожденное дерево-бамбук) глубина стека рекурсии O(n), для сбалансированного — O(log n).',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(h)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Дерево глубины 3", "[3,9,20,null,null,15,7]", "3", () => {
            var t = TestHelpers.BuildTree(new int?[] { 3, 9, 20, null, null, 15, 7 });
            var res = sol.MaxDepth(t);
            return (res == 3, res.ToString());
        });
        RunCase("Пустое дерево", "[]", "0", () => {
            var res = sol.MaxDepth(null);
            return (res == 0, res.ToString());
        });
        RunCase("Один корень", "[1]", "1", () => {
            var res = sol.MaxDepth(TestHelpers.BuildTree(new int?[] { 1 }));
            return (res == 1, res.ToString());
        });`,
      },
      {
        id: 'tree-level-order',
        patternId: 'trees-pattern',
        title: 'Обход бинарного дерева по уровням (BFS)',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Meta', 'Microsoft'],
        statement:
          'Дан корень бинарного дерева TreeNode root. Верните значения его узлов по уровням (слева направо, этаж за этажом) в виде IList<IList<int>>.',
        constraints: ['0 <= количество узлов <= 2000'],
        examples: [
          { input: 'root = [3, 9, 20, null, null, 15, 7]', output: '[[3], [9, 20], [15, 7]]' },
          { input: 'root = []', output: '[]' },
        ],
        hints: [
          'Используйте Queue<TreeNode>. Если root == null, сразу верните пустой список.',
          'На каждой итерации while (queue.Count > 0) запомните int size = queue.Count и обработайте ровно size узлов в один список level.',
        ],
        starterCode: `public class Solution
{
    public IList<IList<int>> LevelOrder(TreeNode root)
    {
        // Ваш код на C# здесь
        return new List<IList<int>>();
    }
}`,
        solutionCode: `public class Solution
{
    public IList<IList<int>> LevelOrder(TreeNode root)
    {
        var result = new List<IList<int>>();
        if (root == null) return result;

        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);

        while (queue.Count > 0)
        {
            int size = queue.Count;
            var level = new List<int>(size);
            for (int i = 0; i < size; i++)
            {
                var node = queue.Dequeue();
                level.Add(node.val);
                if (node.left != null) queue.Enqueue(node.left);
                if (node.right != null) queue.Enqueue(node.right);
            }
            result.Add(level);
        }
        return result;
    }
}`,
        solutionExplanation: {
          simple: 'Лифт спускается этаж за этажом: перед началом этажа считаем, сколько комнат на нём (size), заходим в каждую и записываем её детей на следующий этаж.',
          complex: 'Фиксация size = queue.Count чётко разделяет уровни без необходимости хранить пару (node, depth) в очереди.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Три уровня", "[3,9,20,null,null,15,7]", "[[3], [9, 20], [15, 7]]", () => {
            var res = sol.LevelOrder(TestHelpers.BuildTree(new int?[] { 3, 9, 20, null, null, 15, 7 }));
            var exp = new[] { new[]{3}, new[]{9,20}, new[]{15,7} };
            return (TestHelpers.ExactNestedIntEq(res, exp), TestHelpers.Fmt(res));
        });
        RunCase("Пустое дерево", "[]", "[]", () => {
            var res = sol.LevelOrder(null);
            return (res.Count == 0, TestHelpers.Fmt(res));
        });`,
      },
    ],
  },
  {
    id: 'graphs-pattern',
    order: 11,
    title: 'Графы (BFS, DFS, Топсорт)',
    englishTitle: 'Graphs (BFS / DFS / TopoSort)',
    fromVideo: true,
    level: 'Продвинутый',
    relatedDS: ['graph', 'queue', 'heap', 'dsu'],
    triggers: [
      'Сетка / карта островов / лабиринт 2D (grid[r][c])',
      'Кратчайший путь (без весов → BFS; с весами ≥ 0 → Дейкстра)',
      'Зависимости задач, порядок курсов, поиск циклов → Топологическая сортировка (Кан)',
      'Количество компонент связности → DFS / BFS / DSU',
    ],
    simple: {
      analogyTitle: '«Заливка» в Paint и расписание курсов в университете',
      analogy:
        'Представьте карту океана с островами (1 — суша, 0 — вода). Как посчитать все острова? Идём по карте: наткнулись на кусочек суши → прибавили +1 к счётчику островов и нажали «Заливку водой» (DFS/BFS), которая мгновенно закрашивает весь этот остров целиком, чтобы мы не посчитали его второй раз! А Топологическая сортировка — как учебный план: сначала проходим курсы, у которых НЕТ предварительных требований (inDegree == 0), затем они «разблокируют» следующие курсы.',
      realLifeExamples: [
        'Поиск кратчайшего выхода из лабиринта (BFS волной).',
        'Порядок сборки проектов в Visual Studio Solution (.sln) без циклических зависимостей.',
        'Навигатор: быстрейший маршрут с учётом пробок (алгоритм Дейкстры с PriorityQueue).',
      ],
      keyTakeaway:
        'Для графа всегда выбирайте инструмент по вопросу: Связность → DFS/DSU; Кратчайший путь (равные шаги) → BFS; Зависимости → Топсорт Кана; Веса дорог → Дейкстра.',
    },
    complex: {
      intuition:
        'Алгоритм Кана (топологическая сортировка через BFS): считаем входящую степень inDegree[v] для каждой вершины. Кладём в Queue все вершины с inDegree == 0. Извлекаем u, увеличиваем счётчик обработанных и уменьшаем inDegree у всех соседей v; если inDegree[v] стал 0 — кладём в очередь. Если в конце обработано < n вершин, в графе есть цикл!',
      complexityGain: 'Все базовые обходы графов и алгоритм Кана работают за линейное время O(V + E).',
      edgeCases: [
        'В задачах на сетку всегда проверяйте границы r >= 0 && r < rows && c >= 0 && c < cols ДО обращения к grid[r][c].',
        'Всегда защищайтесь от повторного посещения вершин (visited или модификация сетки \'1\' → \'0\').',
      ],
      csharpTemplate: `// Алгоритм Кана (Топологическая сортировка + проверка цикла)
var adj = Enumerable.Range(0, n).Select(_ => new List<int>()).ToArray();
var inDegree = new int[n];
foreach (var e in edges) { adj[e[1]].Add(e[0]); inDegree[e[0]]++; }

var q = new Queue<int>();
for (int i = 0; i < n; i++) if (inDegree[i] == 0) q.Enqueue(i);

int processed = 0;
while (q.Count > 0)
{
    int u = q.Dequeue();
    processed++;
    foreach (int v in adj[u])
        if (--inDegree[v] == 0) q.Enqueue(v);
}
bool noCycle = (processed == n);`,
    },
    visualSteps: [
      {
        title: 'Топсорт курсов: 0 → 1 → 2 и 0 → 2',
        description: 'Считаем inDegree: [0: 0, 1: 1, 2: 2]. В очередь попадает только курс 0 (inDegree == 0).',
        array: ['Курс 0 (deg=0)', 'Курс 1 (deg=1)', 'Курс 2 (deg=2)'],
        highlights: [{ index: 0, color: '#22c55e' }],
        stack: ['Очередь: [0]'],
        extraNote: 'Начинаем с курса 0',
      },
      {
        title: 'Разблокируем соседей',
        description: 'Прошли 0 → deg[1]=0, deg[2]=1 → в очередь 1. Прошли 1 → deg[2]=0 → в очередь 2. Прошли все 3 курса → циклов нет!',
        array: ['Курс 0 ✓', 'Курс 1 ✓', 'Курс 2 ✓'],
        highlights: [
          { index: 0, color: '#22c55e' },
          { index: 1, color: '#22c55e' },
          { index: 2, color: '#22c55e' },
        ],
        stack: ['Порядок: 0 → 1 → 2'],
        extraNote: 'processed == 3 == n → true!',
      },
    ],
    problems: [
      {
        id: 'gr-num-islands',
        patternId: 'graphs-pattern',
        title: 'Количество островов (DFS по сетке)',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Amazon', 'Google', 'VK'],
        statement:
          'Дана двумерная карта grid из символов \'1\' (суша) и \'0\' (вода). Подсчитайте количество островов. Остров окружён водой и образуется соединением соседних клеток суши по горизонтали или вертикали.',
        constraints: ['1 <= rows, cols <= 300', 'grid[r][c] — \'0\' или \'1\''],
        examples: [
          { input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: '2' },
        ],
        hints: [
          'Проходите двойным циклом по всем клеткам. Если нашли \'1\', увеличьте islands++ и запустите Dfs(r, c).',
          'Внутри Dfs(r, c) сразу «затопите» клетку (grid[r][c] = \'0\') и рекурсивно обойдите 4 соседа.',
        ],
        starterCode: `public class Solution
{
    public int NumIslands(char[][] grid)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int NumIslands(char[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        int islands = 0;

        void Dfs(int r, int c)
        {
            if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1')
                return;
            grid[r][c] = '0';
            Dfs(r + 1, c);
            Dfs(r - 1, c);
            Dfs(r, c + 1);
            Dfs(r, c - 1);
        }

        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (grid[r][c] == '1')
                {
                    islands++;
                    Dfs(r, c);
                }

        return islands;
    }
}`,
        solutionExplanation: {
          simple: 'Нашли землю — посчитали остров и «залили» его целиком водой через DFS, чтобы больше на него не натыкаться.',
          complex: 'Каждая клетка посещается константное число раз → O(R · C). Замена \'1\' на \'0\' экономит память на отдельную матрицу visited.',
          timeComplexity: 'O(R · C)',
          spaceComplexity: 'O(R · C) стек DFS в худшем случае',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Два острова", "3x3 карта", "2", () => {
            var g = new[] { new[]{'1','1','0'}, new[]{'1','0','0'}, new[]{'0','0','1'} };
            var res = sol.NumIslands(g);
            return (res == 2, res.ToString());
        });
        RunCase("Один большой остров", "3x4 карта", "1", () => {
            var g = new[] { new[]{'1','1','1','0'}, new[]{'0','1','0','0'}, new[]{'1','1','0','0'} };
            var res = sol.NumIslands(g);
            return (res == 1, res.ToString());
        });
        RunCase("Только вода", "2x2 нули", "0", () => {
            var g = new[] { new[]{'0','0'}, new[]{'0','0'} };
            var res = sol.NumIslands(g);
            return (res == 0, res.ToString());
        });`,
      },
      {
        id: 'gr-course-schedule',
        patternId: 'graphs-pattern',
        title: 'Расписание курсов (Топологическая сортировка)',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Meta', 'Авито'],
        statement:
          'Всего нужно пройти numCourses курсов (от 0 до numCourses - 1). Дан массив зависимостей prerequisites, где пара [a, b] означает: чтобы пройти курс a, нужно СНАЧАЛА пройти курс b. Верните true, если возможно пройти все курсы (то есть в зависимостях нет циклов), иначе false.',
        constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.Length <= 5000'],
        examples: [
          { input: 'numCourses = 2, prerequisites = [[1, 0]]', output: 'true', explanation: 'Сначала 0, потом 1' },
          { input: 'numCourses = 2, prerequisites = [[1, 0], [0, 1]]', output: 'false', explanation: 'Цикл: 0 ↔ 1' },
        ],
        hints: [
          'Постройте граф b → a и массив входящих степеней inDegree[a]++.',
          'Запустите алгоритм Кана (Queue со всеми курсами, где inDegree == 0). В конце проверьте processed == numCourses.',
        ],
        starterCode: `public class Solution
{
    public bool CanFinish(int numCourses, int[][] prerequisites)
    {
        // Ваш код на C# здесь
        return false;
    }
}`,
        solutionCode: `public class Solution
{
    public bool CanFinish(int numCourses, int[][] prerequisites)
    {
        var adj = new List<int>[numCourses];
        for (int i = 0; i < numCourses; i++) adj[i] = new List<int>();
        var inDegree = new int[numCourses];

        foreach (var p in prerequisites)
        {
            int course = p[0], pre = p[1];
            adj[pre].Add(course);
            inDegree[course]++;
        }

        var q = new Queue<int>();
        for (int i = 0; i < numCourses; i++)
            if (inDegree[i] == 0) q.Enqueue(i);

        int completed = 0;
        while (q.Count > 0)
        {
            int u = q.Dequeue();
            completed++;
            foreach (int next in adj[u])
                if (--inDegree[next] == 0)
                    q.Enqueue(next);
        }
        return completed == numCourses;
    }
}`,
        solutionExplanation: {
          simple: 'Проходим сначала «свободные» курсы, вычёркивая их из списка требований других. Если все курсы удалось пройти — циклов нет!',
          complex: 'Алгоритм Кана находит цикл в ориентированном графе за O(V + E): вершины внутри цикла никогда не достигнут inDegree == 0.',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V + E)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Линейная цепочка", "n=3, [[1,0],[2,1]]", "true", () => {
            var res = sol.CanFinish(3, new[] { new[]{1,0}, new[]{2,1} });
            return (res == true, TestHelpers.Fmt(res));
        });
        RunCase("Цикл из 2 курсов", "n=2, [[1,0],[0,1]]", "false", () => {
            var res = sol.CanFinish(2, new[] { new[]{1,0}, new[]{0,1} });
            return (res == false, TestHelpers.Fmt(res));
        });
        RunCase("Без зависимостей", "n=4, []", "true", () => {
            var res = sol.CanFinish(4, Array.Empty<int[]>());
            return (res == true, TestHelpers.Fmt(res));
        });`,
      },
    ],
  },
  {
    id: 'dynamic-programming',
    order: 12,
    title: 'Динамическое программирование (DP)',
    englishTitle: 'Dynamic Programming',
    fromVideo: true,
    level: 'Продвинутый',
    relatedDS: ['array', 'hash-table'],
    triggers: [
      '«Найдите минимальную стоимость / максимальную выгоду / количество способов»',
      'Текущий выбор влияет на будущие выборы (жадный алгоритм не работает!)',
      'Задачу можно разбить на перекрывающиеся подзадачи меньшего размера',
      'Лестница, рюкзак, размен монет, общие подпоследовательности, пути в сетке',
    ],
    simple: {
      analogyTitle: 'Записная книжка ленивого математика',
      analogy:
        'Если вас спросят «Сколько будет 1+1+1+1+1?», вы посчитаете: «5». А если допишут в конец ещё «+1», вы НЕ будете пересчитывать всё заново — вы просто возьмёте готовый ответ 5 и прибавите 1! Динамическое программирование — это ровно то же самое: «кто не помнит прошлого, обречён пересчитывать его заново». Мы решаем задачу от самых маленьких размеров (0, 1, 2...) и записываем ответы в таблицу dp[], чтобы каждый следующий шаг собирать мгновенно из уже готовых кусочков.',
      realLifeExamples: [
        'Подъём по лестнице на 1 или 2 ступеньки: на ступеньку N можно попасть либо с N-1, либо с N-2.',
        'Размен сдачи минимальным количеством монет (когда номиналы нестандартные, например 1, 3, 4 для суммы 6 → 3+3, а не 4+1+1!).',
        'Автоисправление опечаток (Расстояние Левенштейна — 2D DP).',
      ],
      keyTakeaway:
        'Рецепт любой задачи DP из 4 шагов: 1) Что хранит dp[i]? 2) Базовые случаи (dp[0])? 3) Формула перехода из прошлых состояний? 4) Где лежит итоговый ответ?',
    },
    complex: {
      intuition:
        'Два эквивалентных подхода: 1) Top-Down (Рекурсия + Мемоизация в массиве/словаре) — проще придумать интуитивно. 2) Bottom-Up (Табуляция в цикле for) — нет накладных расходов рекурсии и часто позволяет сжать память с O(n) до O(1) (храня только 2 прошлых состояния prev1, prev2!). Главный признак DP: оптимальная подструктура + перекрывающиеся подзадачи.',
      complexityGain: 'Превращает экспоненциальный перебор O(2^n) в полиномиальное решение O(n) или O(n · m)!',
      edgeCases: [
        'В задачах на минимум (например, Coin Change) инициализируйте dp значением «бесконечность» (amount + 1), а НЕ int.MaxValue — иначе int.MaxValue + 1 вызовет переполнение в отрицательное число!',
        'Проверьте крайние входы: пустой массив, amount == 0, невозможность собрать ответ (-1).',
      ],
      csharpTemplate: `// Пример Bottom-Up DP (Ограбление домов: нельзя брать два соседних)
int prev2 = 0, prev1 = 0; // dp[i-2], dp[i-1]
foreach (int money in nums)
{
    int cur = Math.Max(prev1, prev2 + money);
    prev2 = prev1;
    prev1 = cur;
}
return prev1;`,
    },
    visualSteps: [
      {
        title: 'Размен монет [1, 3, 4] для суммы 6',
        description: 'dp[0]=0. Для сумм 1..4: dp[1]=1, dp[2]=2, dp[3]=1 (монета 3), dp[4]=1 (монета 4).',
        array: [0, 1, 2, 1, 1, '∞', '∞'],
        highlights: [
          { index: 0, color: '#22c55e' },
          { index: 3, color: '#38bdf8' },
          { index: 4, color: '#38bdf8' },
        ],
        extraNote: 'Индекс = сумма, значение = мин. монет',
      },
      {
        title: 'Считаем dp[6] — почему жадный ошибся бы!',
        description: 'Пробуем монеты: 1+dp[5]=3, 1+dp[3]=2 (3+3!), 1+dp[2]=3 (4+1+1). Минимум dp[6] = 2!',
        array: [0, 1, 2, 1, 1, 2, 2],
        pointers: [{ index: 6, label: 'ans=2', color: '#22c55e' }],
        highlights: [
          { index: 3, color: '#f59e0b' },
          { index: 6, color: '#22c55e' },
        ],
        extraNote: 'DP находит 3+3 (2 монеты), а жадный взял бы 4+1+1 (3 монеты)!',
      },
    ],
    problems: [
      {
        id: 'dp-house-robber',
        patternId: 'dynamic-programming',
        title: 'Ограбление домов (1D DP)',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Amazon', 'Тинькофф'],
        statement:
          'Вдоль улицы стоят дома, в каждом доме хранится nums[i] денег. Сигнализация сработает, если ограбить два СОСЕДНИХ дома в одну ночь. Найдите максимальную сумму денег, которую можно унести, не вызвав полицию.',
        constraints: ['1 <= nums.Length <= 100', '0 <= nums[i] <= 400'],
        examples: [
          { input: 'nums = [1, 2, 3, 1]', output: '4', explanation: 'Дом 0 (1) + Дом 2 (3) = 4' },
          { input: 'nums = [2, 7, 9, 3, 1]', output: '12', explanation: '2 + 9 + 1 = 12' },
        ],
        hints: [
          'На каждом доме i есть два выбора: пропустить его (тогда сумма = dp[i-1]) или ограбить (тогда сумма = dp[i-2] + nums[i]).',
          'Переход: dp[i] = Math.Max(dp[i-1], dp[i-2] + nums[i]). Можно обойтись всего двумя переменными prev1 и prev2!',
        ],
        starterCode: `public class Solution
{
    public int Rob(int[] nums)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int Rob(int[] nums)
    {
        int prev2 = 0, prev1 = 0;
        foreach (int x in nums)
        {
            int cur = Math.Max(prev1, prev2 + x);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}`,
        solutionExplanation: {
          simple: 'Перед каждым домом сравниваем: выгоднее оставить лучшую добычу с прошлого шага или взять этот дом + лучшую добычу с позапрошлого шага?',
          complex: 'Состояние dp[i] зависит только от dp[i-1] и dp[i-2], поэтому таблицу можно сжать до O(1) памяти.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Пример 1", "nums=[1,2,3,1]", "4", () => {
            var res = sol.Rob(new[] { 1, 2, 3, 1 });
            return (res == 4, res.ToString());
        });
        RunCase("Пример 2", "nums=[2,7,9,3,1]", "12", () => {
            var res = sol.Rob(new[] { 2, 7, 9, 3, 1 });
            return (res == 12, res.ToString());
        });
        RunCase("Через два дома выгоднее", "nums=[2,1,1,2]", "4", () => {
            var res = sol.Rob(new[] { 2, 1, 1, 2 });
            return (res == 4, res.ToString());
        });
        RunCase("Один дом", "nums=[5]", "5", () => {
            var res = sol.Rob(new[] { 5 });
            return (res == 5, res.ToString());
        });`,
      },
      {
        id: 'dp-coin-change',
        patternId: 'dynamic-programming',
        title: 'Размен монет (Coin Change)',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Amazon', 'Google', 'Ozon'],
        statement:
          'Дан массив номиналов монет coins (монет каждого вида бесконечно много) и целевая сумма amount. Найдите МИНИМАЛЬНОЕ количество монет, необходимое для набора суммы amount. Если сумму набрать невозможно — верните -1.',
        constraints: ['1 <= coins.Length <= 12', '0 <= amount <= 10^4'],
        examples: [
          { input: 'coins = [1, 2, 5], amount = 11', output: '3', explanation: '5 + 5 + 1 = 11' },
          { input: 'coins = [1, 3, 4], amount = 6', output: '2', explanation: '3 + 3 = 6' },
          { input: 'coins = [2], amount = 3', output: '-1' },
        ],
        hints: [
          'Создайте int[] dp = new int[amount + 1], заполните значением amount + 1 (условная бесконечность), а dp[0] = 0.',
          'Для каждой суммы s от 1 до amount переберите каждую монету c: если s >= c, обновите dp[s] = Math.Min(dp[s], dp[s - c] + 1).',
        ],
        starterCode: `public class Solution
{
    public int CoinChange(int[] coins, int amount)
    {
        // Ваш код на C# здесь
        return -1;
    }
}`,
        solutionCode: `public class Solution
{
    public int CoinChange(int[] coins, int amount)
    {
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Array.Fill(dp, inf);
        dp[0] = 0;

        for (int s = 1; s <= amount; s++)
        {
            foreach (int c in coins)
            {
                if (s >= c)
                    dp[s] = Math.Min(dp[s], dp[s - c] + 1);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
        solutionExplanation: {
          simple: 'По очереди находим лучший размен для 1 рубля, 2 рублей, 3 рублей... Чтобы разменять S, пробуем отложить по одной монете каждого вида и смотрим уже готовый лучший ответ для остатка!',
          complex: 'Классический неограниченный рюкзак (Unbounded Knapsack). Использование inf = amount + 1 безопасно от переполнения при +1.',
          timeComplexity: 'O(amount · coins.Length)',
          spaceComplexity: 'O(amount)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Стандартные монеты", "coins=[1,2,5], amount=11", "3", () => {
            var res = sol.CoinChange(new[] { 1, 2, 5 }, 11);
            return (res == 3, res.ToString());
        });
        RunCase("Ловушка для жадного", "coins=[1,3,4], amount=6", "2", () => {
            var res = sol.CoinChange(new[] { 1, 3, 4 }, 6);
            return (res == 2, res.ToString());
        });
        RunCase("Невозможно набрать", "coins=[2], amount=3", "-1", () => {
            var res = sol.CoinChange(new[] { 2 }, 3);
            return (res == -1, res.ToString());
        });
        RunCase("Нулевая сумма", "coins=[1], amount=0", "0", () => {
            var res = sol.CoinChange(new[] { 1 }, 0);
            return (res == 0, res.ToString());
        });`,
      },
    ],
  },
];

