import { AlgorithmPattern } from '../types';

export const PATTERNS_PART_1: AlgorithmPattern[] = [
  {
    id: 'two-pointers',
    order: 1,
    title: 'Два указателя',
    englishTitle: 'Two Pointers',
    fromVideo: true,
    level: 'Базовый',
    relatedDS: ['array', 'string'],
    triggers: [
      'Отсортированный массив или строка',
      'Найти пару/тройку с заданной суммой',
      'Палиндром или сравнение с двух концов',
      'Удалить дубликаты или сжать массив без доп. памяти O(1)',
    ],
    simple: {
      analogyTitle: 'Двое друзей идут навстречу по длинному коридору',
      analogy:
        'Представьте, что вы и друг ищете в ряду книг, расставленных строго по цене (от дешёвых к дорогим), две книги ровно на 1000 рублей. Вместо того чтобы перебирать каждую пару (это займёт вечность!), вы встаёте у самой дешёвой книги слева, а друг — у самой дорогой справа. Если сумма цен больше 1000 — друг делает шаг влево к чуть более дешёвой книге. Если сумма меньше 1000 — вы делаете шаг вправо к чуть более дорогой. Так вы встретитесь за один единственный проход!',
      realLifeExamples: [
        'Проверка палиндрома: палец слева и палец справа сходятся к центру слова.',
        'Слияние двух отсортированных очередей по росту в одну.',
        'Перемещение всех нулей в конец массива: один указатель читает, второй «записывает» ненулевые.',
      ],
      keyTakeaway:
        'Два указателя превращают вложенный цикл O(n²) в один линейный проход O(n) и не требуют дополнительной памяти O(1).',
    },
    complex: {
      intuition:
        'Существуют три основных разновидности: 1) Встречные указатели (left = 0, right = n - 1) — работают благодаря монотонности (отсортированности), позволяя отбрасывать целые строки/столбцы матрицы пар за один шаг. 2) Однонаправленные (read / write) — для in-place модификации массива. 3) Параллельные — по двум разным отсортированным массивам.',
      complexityGain: 'Снижает время с O(n²) (перебор всех пар) до O(n), сохраняя память O(1).',
      edgeCases: [
        'Условие цикла: left < right (строго, если нужна пара разных элементов) или left <= right (для палиндрома/перезаписи).',
        'Массив длины 0 или 1.',
        'Переполнение int при сложении больших чисел (иногда нужен long).',
      ],
      csharpTemplate: `// Встречные два указателя на отсортированном массиве
int left = 0, right = nums.Length - 1;
while (left < right)
{
    int sum = nums[left] + nums[right];
    if (sum == target) return new[] { left, right };
    if (sum < target) left++;   // нужна сумма больше
    else right--;               // нужна сумма меньше
}`,
    },
    visualSteps: [
      {
        title: 'Ищем сумму 9 в [1, 2, 4, 6, 8, 11]',
        description: 'Ставим L на начало (1) и R на конец (11). Сумма = 1 + 11 = 12 > 9.',
        array: [1, 2, 4, 6, 8, 11],
        pointers: [
          { index: 0, label: 'L', color: '#38bdf8' },
          { index: 5, label: 'R', color: '#f472b6' },
        ],
        extraNote: '12 > 9 → уменьшаем сумму, двигаем R влево',
      },
      {
        title: 'Сдвигаем R влево',
        description: 'Теперь L=0 (1), R=4 (8). Проверяем сумму: 1 + 8 = 9!',
        array: [1, 2, 4, 6, 8, 11],
        pointers: [
          { index: 0, label: 'L', color: '#38bdf8' },
          { index: 4, label: 'R', color: '#f472b6' },
        ],
        highlights: [
          { index: 0, color: '#22c55e' },
          { index: 4, color: '#22c55e' },
        ],
        extraNote: '1 + 8 == 9 → Ответ найден [0, 4] всего за 2 шага!',
      },
    ],
    problems: [
      {
        id: 'tp-two-sum-sorted',
        patternId: 'two-pointers',
        title: 'Два числа в отсортированном массиве',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Ozon', 'Amazon'],
        statement:
          'Дан отсортированный по неубыванию массив целых чисел nums и число target. Найдите два различных индекса [i, j] (i < j), таких что nums[i] + nums[j] == target. Гарантируется, что решение единственно. Решите задачу за O(n) по времени и O(1) по памяти.',
        constraints: ['2 <= nums.Length <= 10^5', 'Массив отсортирован по неубыванию', 'Решение единственно'],
        examples: [
          { input: 'nums = [1, 2, 4, 6, 8, 11], target = 9', output: '[0, 4]', explanation: 'nums[0] + nums[4] = 1 + 8 = 9' },
          { input: 'nums = [-3, 0, 3, 5], target = 2', output: '[0, 3]', explanation: '-3 + 5 = 2' },
        ],
        hints: [
          'Поставьте left = 0 и right = nums.Length - 1.',
          'Если nums[left] + nums[right] > target, сдвиньте right влево. Если меньше — сдвиньте left вправо.',
        ],
        starterCode: `public class Solution
{
    public int[] TwoSumSorted(int[] nums, int target)
    {
        // Ваш код на C# здесь
        return Array.Empty<int>();
    }
}`,
        solutionCode: `public class Solution
{
    public int[] TwoSumSorted(int[] nums, int target)
    {
        int left = 0, right = nums.Length - 1;
        while (left < right)
        {
            int sum = nums[left] + nums[right];
            if (sum == target)
                return new[] { left, right };
            if (sum < target)
                left++;
            else
                right--;
        }
        return Array.Empty<int>();
    }
}`,
        solutionExplanation: {
          simple: 'Идём с двух краёв навстречу: сумма слишком велика — отходим от большого числа справа; слишком мала — отходим от маленького слева.',
          complex: 'Инвариант: ни один отброшенный элемент не может быть частью ответа, поскольку при nums[l] + nums[r] > target любая пара с nums[r] и элементом правее l будет ещё больше.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Базовый пример", "nums=[1,2,4,6,8,11], target=9", "[0, 4]", () => {
            var res = sol.TwoSumSorted(new[] { 1, 2, 4, 6, 8, 11 }, 9);
            return (TestHelpers.IntArrayEq(res, new[] { 0, 4 }), TestHelpers.Fmt(res));
        });
        RunCase("Отрицательные числа", "nums=[-3,0,3,5], target=2", "[0, 3]", () => {
            var res = sol.TwoSumSorted(new[] { -3, 0, 3, 5 }, 2);
            return (TestHelpers.IntArrayEq(res, new[] { 0, 3 }), TestHelpers.Fmt(res));
        });
        RunCase("Два элемента", "nums=[5,5], target=10", "[0, 1]", () => {
            var res = sol.TwoSumSorted(new[] { 5, 5 }, 10);
            return (TestHelpers.IntArrayEq(res, new[] { 0, 1 }), TestHelpers.Fmt(res));
        });
        RunCase("Пара в центре", "nums=[1,3,5,7,10,20], target=12", "[2, 3]", () => {
            var res = sol.TwoSumSorted(new[] { 1, 3, 5, 7, 10, 20 }, 12);
            return (TestHelpers.IntArrayEq(res, new[] { 2, 3 }), TestHelpers.Fmt(res));
        });`,
      },
      {
        id: 'tp-container-water',
        patternId: 'two-pointers',
        title: 'Контейнер с наибольшим количеством воды',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Meta'],
        statement:
          'Дан массив целых неотрицательных чисел height, где height[i] — высота вертикальной стенки в координате i. Найдите две стенки, которые вместе с осью X образуют контейнер, вмещающий максимальное количество воды. Площадь = (right - left) * Math.Min(height[left], height[right]).',
        constraints: ['2 <= height.Length <= 10^5', '0 <= height[i] <= 10^4'],
        examples: [
          { input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', output: '49', explanation: 'Стенки с индексами 1 (высота 8) и 8 (высота 7): ширина 7 × высота 7 = 49' },
          { input: 'height = [1, 1]', output: '1' },
        ],
        hints: [
          'Начните с максимально широкого контейнера: left = 0, right = height.Length - 1.',
          'Высота воды ограничена более НИЗКОЙ стенкой. Какую стенку имеет смысл двигать, чтобы получить шанс увеличить площадь?',
        ],
        starterCode: `public class Solution
{
    public int MaxArea(int[] height)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int MaxArea(int[] height)
    {
        int left = 0, right = height.Length - 1;
        int best = 0;
        while (left < right)
        {
            int width = right - left;
            int h = Math.Min(height[left], height[right]);
            best = Math.Max(best, width * h);

            if (height[left] < height[right])
                left++;
            else
                right--;
        }
        return best;
    }
}`,
        solutionExplanation: {
          simple: 'Вода выльется через самую низкую стенку. Если сдвинуть высокую стенку, ширина уменьшится, а уровень воды точно не вырастет. Поэтому всегда двигаем более низкую стенку в надежде найти стенку повыше!',
          complex: 'Жадный выбор двух указателей корректен: для более низкой стенки h[left] её максимальная возможная площадь с любой другой стенкой внутри [left+1..right-1] заведомо меньше текущей (ширина меньше, а высота ≤ h[left]), поэтому её можно безопасно исключить.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Классический пример", "height=[1,8,6,2,5,4,8,3,7]", "49", () => {
            var res = sol.MaxArea(new[] { 1, 8, 6, 2, 5, 4, 8, 3, 7 });
            return (res == 49, res.ToString());
        });
        RunCase("Две стенки", "height=[1,1]", "1", () => {
            var res = sol.MaxArea(new[] { 1, 1 });
            return (res == 1, res.ToString());
        });
        RunCase("Высокие в центре", "height=[1,2,100,100,2,1]", "100", () => {
            var res = sol.MaxArea(new[] { 1, 2, 100, 100, 2, 1 });
            return (res == 100, res.ToString());
        });
        RunCase("Нулевые стенки", "height=[0,5,0,5,0]", "10", () => {
            var res = sol.MaxArea(new[] { 0, 5, 0, 5, 0 });
            return (res == 10, res.ToString());
        });`,
      },
    ],
  },
  {
    id: 'sliding-window',
    order: 2,
    title: 'Плавающее окно',
    englishTitle: 'Sliding Window',
    fromVideo: true,
    level: 'Базовый',
    relatedDS: ['array', 'string', 'hash-table'],
    triggers: [
      'Слово «подмассив» или «подстрока» (непрерывный кусок!)',
      'Самая длинная / короткая подстрока с условием',
      'Максимальная сумма / среднее на отрезке длины K',
      'Не более K нулей / замен / уникальных символов',
    ],
    simple: {
      analogyTitle: 'Гусеница, ползущая по линейке',
      analogy:
        'Представьте гусеницу, которая ползёт по ленте с буквами. Она вытягивает голову вправо (right++), «съедая» новую букву. Как только внутри её тела нарушается правило (например, попалась повторная буква или сумма стала слишком большой), она подтягивает хвост вправо (left++), «выплёвывая» лишние буквы, пока правило снова не заработает. При этом нам не нужно пересчитывать всё окно с нуля — мы просто добавляем правый элемент и вычитаем левый!',
      realLifeExamples: [
        'Окно вагона поезда: пейзаж справа появляется, слева исчезает.',
        'Скользящее среднее температуры за последние 7 дней.',
        'Поиск самой длинной серии дней подряд без дождей (с возможностью «простить» 1 дождливый день).',
      ],
      keyTakeaway:
        'Правая граница расширяет окно, а левая сжимает его, когда нарушен инвариант. Каждый элемент входит и выходит из окна максимум 1 раз — итого O(n)!',
    },
    complex: {
      intuition:
        'Два типа окон: 1) Фиксированного размера K — на каждом шаге sum += nums[r] - nums[r - k]. 2) Динамического размера — правый указатель r идёт от 0 до n-1, добавляя элемент в состояние окна (счётчик, Dictionary, сумму); пока окно НЕ валидно, двигаем left++ и удаляем nums[left] из состояния; затем обновляем ответ Math.Max(ans, r - left + 1).',
      complexityGain: 'Вместо проверки всех O(n²) подмассивов (и пересчёта их за O(n³)) решает задачу за строгие O(n).',
      edgeCases: [
        'Не работает для задачи «подмассив с суммой K», если в массиве есть ОТРИЦАТЕЛЬНЫЕ числа (окно теряет монотонность → тогда нужны Префиксные суммы + Dictionary!).',
        'Пустая строка "" или k > nums.Length.',
        'Внимательно следите за длиной окна: она равна right - left + 1.',
      ],
      csharpTemplate: `// Динамическое плавающее окно (шаблон на C#)
int left = 0, best = 0;
var windowState = new Dictionary<char, int>();

for (int right = 0; right < s.Length; right++)
{
    char add = s[right];
    windowState[add] = windowState.GetValueOrDefault(add) + 1;

    // Пока инвариант окна нарушен — сжимаем слева
    while (windowState[add] > 1)
    {
        char rem = s[left++];
        windowState[rem]--;
    }

    best = Math.Max(best, right - left + 1);
}`,
    },
    visualSteps: [
      {
        title: 'Самая длинная подстрока без повторов: "a b c a b"',
        description: 'Расширяем окно вправо: "a" → "ab" → "abc". Повторов нет, лучшая длина = 3.',
        array: ['a', 'b', 'c', 'a', 'b'],
        window: { start: 0, end: 2 },
        pointers: [
          { index: 0, label: 'L', color: '#38bdf8' },
          { index: 2, label: 'R', color: '#f472b6' },
        ],
        extraNote: 'Окно "abc" валидно, best = 3',
      },
      {
        title: 'Встретили повтор "a" на R=3!',
        description: 'В окне "abca" две буквы "a" — инвариант нарушен! Сдвигаем L вправо, выкидывая левую "a".',
        array: ['a', 'b', 'c', 'a', 'b'],
        window: { start: 1, end: 3 },
        pointers: [
          { index: 1, label: 'L', color: '#38bdf8' },
          { index: 3, label: 'R', color: '#f472b6' },
        ],
        highlights: [{ index: 3, color: '#f59e0b' }],
        extraNote: 'После сжатия окно "bca" снова валидно, длина = 3',
      },
    ],
    problems: [
      {
        id: 'sw-max-subarray-k',
        patternId: 'sliding-window',
        title: 'Максимальная сумма подмассива длины K',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Сбер'],
        statement:
          'Дан массив целых чисел nums и число k (1 <= k <= nums.Length). Найдите максимальную сумму любого непрерывного подмассива ровно длины k.',
        constraints: ['1 <= k <= nums.Length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
        examples: [
          { input: 'nums = [2, 1, 5, 1, 3, 2], k = 3', output: '9', explanation: 'Подмассив [5, 1, 3] даёт сумму 9' },
          { input: 'nums = [-4, -2, -1, -5], k = 2', output: '-3', explanation: 'Подмассив [-2, -1] даёт -3' },
        ],
        hints: [
          'Посчитайте сумму первых k элементов.',
          'Дальше двигайте окно: прибавляйте nums[i] и вычитайте nums[i - k]. Не забудьте инициализировать maxSum первой суммой (а не 0 — числа могут быть отрицательными!).',
        ],
        starterCode: `public class Solution
{
    public int MaxSubarraySum(int[] nums, int k)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int MaxSubarraySum(int[] nums, int k)
    {
        int windowSum = 0;
        for (int i = 0; i < k; i++)
            windowSum += nums[i];

        int maxSum = windowSum;
        for (int i = k; i < nums.Length; i++)
        {
            windowSum += nums[i] - nums[i - k];
            if (windowSum > maxSum)
                maxSum = windowSum;
        }
        return maxSum;
    }
}`,
        solutionExplanation: {
          simple: 'Посчитали сумму первых K чисел, а потом просто «подкатываем» окно на шаг вправо: новое число прибавили, старое вычли.',
          complex: 'Фиксированное скользящее окно обновляет инвариант за O(1) на шаг. Инициализация maxSum = windowSum корректно обрабатывает массивы из одних отрицательных чисел.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Базовый пример", "nums=[2,1,5,1,3,2], k=3", "9", () => {
            var res = sol.MaxSubarraySum(new[] { 2, 1, 5, 1, 3, 2 }, 3);
            return (res == 9, res.ToString());
        });
        RunCase("Все отрицательные", "nums=[-4,-2,-1,-5], k=2", "-3", () => {
            var res = sol.MaxSubarraySum(new[] { -4, -2, -1, -5 }, 2);
            return (res == -3, res.ToString());
        });
        RunCase("k равно длине", "nums=[3,7,-2], k=3", "8", () => {
            var res = sol.MaxSubarraySum(new[] { 3, 7, -2 }, 3);
            return (res == 8, res.ToString());
        });
        RunCase("k = 1", "nums=[1,9,2,8], k=1", "9", () => {
            var res = sol.MaxSubarraySum(new[] { 1, 9, 2, 8 }, 1);
            return (res == 9, res.ToString());
        });`,
      },
      {
        id: 'sw-longest-unique',
        patternId: 'sliding-window',
        title: 'Самая длинная подстрока без повторяющихся символов',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Авито', 'Тинькофф'],
        statement:
          'Дана строка s. Найдите длину самой длинной подстроки (непрерывного фрагмента), не содержащей повторяющихся символов.',
        constraints: ['0 <= s.Length <= 5 * 10^4', 'Строка может содержать любые ASCII символы'],
        examples: [
          { input: 's = "abcabcbb"', output: '3', explanation: 'Подстрока "abc" имеет длину 3' },
          { input: 's = "bbbbb"', output: '1' },
          { input: 's = "pwwkew"', output: '3', explanation: 'Подстрока "wke"' },
        ],
        hints: [
          'Храните в HashSet<char> (или Dictionary<char, int> с последним индексом) символы текущего окна [left..right].',
          'Пока s[right] уже есть в множестве, удаляйте s[left] и делайте left++.',
        ],
        starterCode: `public class Solution
{
    public int LengthOfLongestSubstring(string s)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int LengthOfLongestSubstring(string s)
    {
        var seen = new HashSet<char>();
        int left = 0, best = 0;

        for (int right = 0; right < s.Length; right++)
        {
            while (seen.Contains(s[right]))
            {
                seen.Remove(s[left]);
                left++;
            }
            seen.Add(s[right]);
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}`,
        solutionExplanation: {
          simple: 'Держим в окне только уникальные буквы. Как только правая граница встречает дубликат — подтягиваем левую границу, выкидывая буквы, пока дубликат не исчезнет.',
          complex: 'Каждый символ добавляется в HashSet ровно 1 раз и удаляется максимум 1 раз, поэтому суммарное число итераций внутреннего while за весь цикл не превышает n → O(n).',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(min(n, |Σ|))',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Пример abcabcbb", "s=\\"abcabcbb\\"", "3", () => {
            var res = sol.LengthOfLongestSubstring("abcabcbb");
            return (res == 3, res.ToString());
        });
        RunCase("Одинаковые символы", "s=\\"bbbbb\\"", "1", () => {
            var res = sol.LengthOfLongestSubstring("bbbbb");
            return (res == 1, res.ToString());
        });
        RunCase("Пример pwwkew", "s=\\"pwwkew\\"", "3", () => {
            var res = sol.LengthOfLongestSubstring("pwwkew");
            return (res == 3, res.ToString());
        });
        RunCase("Пустая строка", "s=\\"\\"", "0", () => {
            var res = sol.LengthOfLongestSubstring("");
            return (res == 0, res.ToString());
        });
        RunCase("Все уникальные", "s=\\"abcdef\\"", "6", () => {
            var res = sol.LengthOfLongestSubstring("abcdef");
            return (res == 6, res.ToString());
        });`,
      },
    ],
  },
  {
    id: 'hash-table-pattern',
    order: 3,
    title: 'Хэш-таблицы',
    englishTitle: 'Hash Table Patterns',
    fromVideo: true,
    level: 'Базовый',
    relatedDS: ['hash-table', 'string'],
    triggers: [
      'Нужно быстро проверить «встречалось ли раньше» за O(1)',
      'Найти пару с суммой X в НЕотсортированном массиве',
      'Анаграммы, подсчёт частот символов или слов',
      'Группировка объектов по каноническому ключу',
    ],
    simple: {
      analogyTitle: 'Блокнот детектива с мгновенным алфавитным указателем',
      analogy:
        'Представьте, что вы ищете среди 1000 гостей двух человек, чьи номера билетов в сумме дают 50. Можно знакомить каждого с каждым (полмиллиона рукопожатий!), а можно просто вести блокнот: подходит гость с билетом №17 — вы мгновенно смотрите в блокнот: «Приходил ли уже гость с билетом 50 - 17 = 33?». Нет? Записываем №17 в блокнот и идём дальше! Как только придёт №33, он мгновенно увидит №17 в блокноте!',
      realLifeExamples: [
        'Сортировка носков по парам: кладём одинокий носок в корзину; попалась пара — сразу соединяем!',
        'Группировка анаграмм: все слова из одинаковых букв ("eat", "tea", "ate") имеют один паспорт "aet".',
        'Поиск первого уникального символа в строке за два прохода.',
      ],
      keyTakeaway:
        'Золотой обмен алгоритмов: тратим O(n) памяти на Dictionary/HashSet, чтобы убрать внутренний цикл и ускорить решение с O(n²) до O(n)!',
    },
    complex: {
      intuition:
        'Три главных паттерна с хэш-таблицами: 1) Complement Lookup (храним уже просмотренные элементы и ищем target - x за O(1)). 2) Frequency Counter (подсчёт вхождений символов/чисел). 3) Canonical Key Grouping (приводим объект к уникальному ключу — например, отсортированной строке или массиву частот — и складываем в Dictionary<string, List<string>>).',
      complexityGain: 'Заменяет линейный поиск O(n) внутри цикла на поиск в словаре O(1), превращая O(n²) в O(n).',
      edgeCases: [
        'Не используйте один и тот же элемент дважды (в Two Sum сначала проверяем словарь, и только потом добавляем текущий элемент!).',
        'В C# избегайте двойного обращения dict.ContainsKey(k) + dict[k] — используйте dict.TryGetValue(k, out int idx).',
      ],
      csharpTemplate: `// Паттерн Complement Lookup (Two Sum) на C#
var seen = new Dictionary<int, int>(); // значение -> индекс
for (int i = 0; i < nums.Length; i++)
{
    int need = target - nums[i];
    if (seen.TryGetValue(need, out int prevIdx))
        return new[] { prevIdx, i };

    seen[nums[i]] = i;
}`,
    },
    visualSteps: [
      {
        title: 'Two Sum: nums = [2, 7, 11, 15], target = 9',
        description: 'i = 0, число 2. Нужно 9 - 2 = 7. В словаре пусто → запоминаем 2 → индекс 0.',
        array: [2, 7, 11, 15],
        pointers: [{ index: 0, label: 'i', color: '#38bdf8' }],
        hashMap: [{ key: '2', value: 'idx 0' }],
        extraNote: 'Нужно 7 — нет в словаре, записали {2: 0}',
      },
      {
        title: 'i = 1, число 7 — мгновенное совпадение!',
        description: 'Нужно 9 - 7 = 2. Ключ 2 УЖЕ есть в словаре с индексом 0! Возвращаем [0, 1].',
        array: [2, 7, 11, 15],
        pointers: [{ index: 1, label: 'i', color: '#22c55e' }],
        highlights: [
          { index: 0, color: '#22c55e' },
          { index: 1, color: '#22c55e' },
        ],
        hashMap: [{ key: '2', value: 'idx 0 ✓' }],
        extraNote: 'Нашли пару за O(1) без вложенного цикла!',
      },
    ],
    problems: [
      {
        id: 'ht-two-sum',
        patternId: 'hash-table-pattern',
        title: 'Сумма двух чисел (Two Sum)',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Google', 'Amazon', 'VK'],
        statement:
          'Дан НЕотсортированный массив целых чисел nums и число target. Верните индексы двух различных элементов [i, j] (i < j), сумма которых равна target. Гарантируется ровно одно решение.',
        constraints: ['2 <= nums.Length <= 10^4', '-10^9 <= nums[i], target <= 10^9'],
        examples: [
          { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]' },
          { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' },
        ],
        hints: [
          'Создайте Dictionary<int, int> map (число -> его индекс).',
          'Для каждого nums[i] проверьте, есть ли в map число target - nums[i]. Если есть — верните пару индексов!',
        ],
        starterCode: `public class Solution
{
    public int[] TwoSum(int[] nums, int target)
    {
        // Ваш код на C# здесь
        return Array.Empty<int>();
    }
}`,
        solutionCode: `public class Solution
{
    public int[] TwoSum(int[] nums, int target)
    {
        var map = new Dictionary<int, int>();
        for (int i = 0; i < nums.Length; i++)
        {
            int need = target - nums[i];
            if (map.TryGetValue(need, out int prevIdx))
                return new[] { prevIdx, i };
            map[nums[i]] = i;
        }
        return Array.Empty<int>();
    }
}`,
        solutionExplanation: {
          simple: 'Идём по массиву один раз: спрашиваем словарь «есть ли уже недостающая половинка?», если нет — записываем текущее число.',
          complex: 'Однопроходная хэш-таблица гарантирует i != j (так как текущий элемент кладётся после проверки) и обеспечивает O(n) среднее время.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Базовый", "nums=[2,7,11,15], target=9", "[0, 1]", () => {
            var res = sol.TwoSum(new[] { 2, 7, 11, 15 }, 9);
            return (TestHelpers.IntArrayEq(res, new[] { 0, 1 }), TestHelpers.Fmt(res));
        });
        RunCase("Не с начала", "nums=[3,2,4], target=6", "[1, 2]", () => {
            var res = sol.TwoSum(new[] { 3, 2, 4 }, 6);
            return (TestHelpers.IntArrayEq(res, new[] { 1, 2 }), TestHelpers.Fmt(res));
        });
        RunCase("Одинаковые числа", "nums=[3,3], target=6", "[0, 1]", () => {
            var res = sol.TwoSum(new[] { 3, 3 }, 6);
            return (TestHelpers.IntArrayEq(res, new[] { 0, 1 }), TestHelpers.Fmt(res));
        });`,
      },
      {
        id: 'ht-group-anagrams',
        patternId: 'hash-table-pattern',
        title: 'Группировка анаграмм',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Авито', 'Meta'],
        statement:
          'Дан массив строк strs (только строчные латинские буквы). Сгруппируйте анаграммы вместе и верните список групп в любом порядке. Анаграммы — слова, состоящие из одинакового набора букв (например, "eat", "tea", "ate").',
        constraints: ['1 <= strs.Length <= 10^4', '0 <= strs[i].Length <= 100'],
        examples: [
          { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]' },
          { input: 'strs = [""]', output: '[[""]]' },
        ],
        hints: [
          'У всех анаграмм совпадает отсортированный набор букв (например, "eat" → "aet", "tea" → "aet").',
          'Используйте Dictionary<string, IList<string>>, где ключ — отсортированные символы слова (new string(chars)).',
        ],
        starterCode: `public class Solution
{
    public IList<IList<string>> GroupAnagrams(string[] strs)
    {
        // Ваш код на C# здесь
        return new List<IList<string>>();
    }
}`,
        solutionCode: `public class Solution
{
    public IList<IList<string>> GroupAnagrams(string[] strs)
    {
        var groups = new Dictionary<string, IList<string>>();
        foreach (string s in strs)
        {
            char[] chars = s.ToCharArray();
            Array.Sort(chars);
            string key = new string(chars);

            if (!groups.TryGetValue(key, out var list))
            {
                list = new List<string>();
                groups[key] = list;
            }
            list.Add(s);
        }
        return new List<IList<string>>(groups.Values);
    }
}`,
        solutionExplanation: {
          simple: 'Каждому слову выдаём «паспорт» — его буквы по алфавиту. Все анаграммы получают одинаковый паспорт и попадают в одну коробку словаря!',
          complex: 'Сортировка символов даёт O(N · K log K), где K — максимальная длина слова. Можно ускорить до O(N · K), формируя ключ из 26 счётчиков частот, но на практике сортировка коротких char[] часто даже быстрее из-за кэша.',
          timeComplexity: 'O(N · K log K)',
          spaceComplexity: 'O(N · K)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Классический пример", "strs=[\\"eat\\",\\"tea\\",\\"tan\\",\\"ate\\",\\"nat\\",\\"bat\\"]", "3 группы", () => {
            var res = sol.GroupAnagrams(new[] { "eat", "tea", "tan", "ate", "nat", "bat" });
            var exp = new[] { new[] { "eat", "tea", "ate" }, new[] { "tan", "nat" }, new[] { "bat" } };
            return (TestHelpers.UnorderedNestedStringEq(res, exp), TestHelpers.Fmt(res));
        });
        RunCase("Пустая строка", "strs=[\\"\\"]", "[[\\"\\"]]", () => {
            var res = sol.GroupAnagrams(new[] { "" });
            var exp = new[] { new[] { "" } };
            return (TestHelpers.UnorderedNestedStringEq(res, exp), TestHelpers.Fmt(res));
        });
        RunCase("Одна буква", "strs=[\\"a\\",\\"b\\",\\"a\\"]", "[[\\"a\\",\\"a\\"],[\\"b\\"]]", () => {
            var res = sol.GroupAnagrams(new[] { "a", "b", "a" });
            var exp = new[] { new[] { "a", "a" }, new[] { "b" } };
            return (TestHelpers.UnorderedNestedStringEq(res, exp), TestHelpers.Fmt(res));
        });`,
      },
    ],
  },
  {
    id: 'intervals-sweep',
    order: 4,
    title: 'Точки и отрезки (Сканирующая прямая)',
    englishTitle: 'Intervals & Sweep Line',
    fromVideo: true,
    level: 'Средний',
    relatedDS: ['array', 'heap'],
    triggers: [
      'Даны интервалы времени [start, end]: встречи, гости в отеле, отрезки на прямой',
      'Объединить пересекающиеся отрезки',
      'Сколько событий происходило одновременно в пике?',
      'Покрытие точек отрезками (одна из любимых тем Яндекса!)',
    ],
    simple: {
      analogyTitle: 'Охранник со счётчиком на входе в кафе',
      analogy:
        'Как узнать максимальное количество людей, одновременно находившихся в кафе за день, если у вас есть список «пришёл в 10:00, ушёл в 12:30»? Не нужно проверять каждую минуту дня! Разбейте каждого гостя на два события: (+1 человек в 10:00) и (-1 человек в 12:30). Отсортируйте все события по времени и просто идите по часам, прибавляя +1 на входе и -1 на выходе. Максимальное число на счётчике охранника — и есть ответ!',
      realLifeExamples: [
        'Сколько переговорных комнат нужно забронировать для всех встреч в офисе?',
        'Максимальное количество гостей в отеле одновременно (классика собесов в Яндекс!).',
        'Объединение занятых слотов в Google Календаре в сплошные блоки.',
      ],
      keyTakeaway:
        'Два золотых приёма: 1) Для слияния отрезков — сортируем по start. 2) Для подсчёта наложений — превращаем каждый отрезок в два события (start, +1) и (end, -1) и сортируем!',
    },
    complex: {
      intuition:
        'Метод сканирующей прямой (Sweep Line / Event Sorting) переводит 2D-проблему пересечений отрезков в 1D-последовательность отсортированных событий. Критически важен порядок сортировки при СОВПАДЕНИИ координат (tie-breaking): если отрезок [1, 5] и [5, 8] НЕ считаются пересекающимися (полуинтервалы — как встречи), то событие «уход (-1)» должно идти РАНЬШЕ «прихода (+1)». Если считаются пересекающимися (замкнутые отрезки) — наоборот!',
      complexityGain: 'Вместо проверки всех пар отрезков O(n²) или обхода всех координат O(MaxCoord) работает за O(n log n) на сортировку.',
      edgeCases: [
        'Tie-breaking при равных координатах: (-1) до (+1) для встреч [1, 5] и [5, 8], или (+1) до (-1) для замкнутых отрезков.',
        'Вложенные отрезки: [1, 10] и [2, 5] — при слиянии новый конец равен Math.Max(lastEnd, currEnd), а не просто currEnd!',
        'Пустой массив интервалов.',
      ],
      csharpTemplate: `// Метод сканирующей прямой (Sweep Line) на C#
var events = new List<(int time, int delta)>();
foreach (var iv in intervals)
{
    events.Add((iv[0], +1)); // событие начала
    events.Add((iv[1], -1)); // событие конца
}
// При совпадении времени: сначала уход (-1), потом приход (+1)
events.Sort((a, b) => a.time != b.time ? a.time.CompareTo(b.time) : a.delta.CompareTo(b.delta));

int active = 0, maxActive = 0;
foreach (var (_, delta) in events)
{
    active += delta;
    maxActive = Math.Max(maxActive, active);
}`,
    },
    visualSteps: [
      {
        title: 'События для встреч [1,4], [2,6], [4,7]',
        description: 'Превращаем отрезки в события и сортируем: (1,+1), (2,+1), (4,-1), (4,+1), (6,-1), (7,-1).',
        array: ['(1,+1)', '(2,+1)', '(4,-1)', '(4,+1)', '(6,-1)', '(7,-1)'],
        pointers: [{ index: 1, label: 't=2', color: '#f472b6' }],
        highlights: [
          { index: 0, color: '#38bdf8' },
          { index: 1, color: '#22c55e' },
        ],
        extraNote: 'В t=1 active=1, в t=2 active=2 (пик!)',
      },
      {
        title: 'Момент t=4: сначала выход (-1), потом вход (+1)',
        description: 'Встреча [1,4] закончилась ровно в 4, а [4,7] началась в 4 — им хватает той же комнаты! active: 2 → 1 → 2.',
        array: ['(1,+1)', '(2,+1)', '(4,-1)', '(4,+1)', '(6,-1)', '(7,-1)'],
        pointers: [
          { index: 2, label: '-1', color: '#ef4444' },
          { index: 3, label: '+1', color: '#22c55e' },
        ],
        extraNote: 'Максимум одновременно = 2 комнаты!',
      },
    ],
    problems: [
      {
        id: 'iv-merge-intervals',
        patternId: 'intervals-sweep',
        title: 'Слияние пересекающихся отрезков',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Авито', 'Ozon'],
        statement:
          'Дан массив отрезков intervals, где intervals[i] = [start_i, end_i]. Объедините все пересекающиеся (и соприкасающиеся в точке, например [1,4] и [4,5]) отрезки и верните массив непересекающихся отрезков, отсортированный по началу.',
        constraints: ['1 <= intervals.Length <= 10^4', '0 <= start_i <= end_i <= 10^4'],
        examples: [
          { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' },
          { input: 'intervals = [[1,4],[4,5]]', output: '[[1,5]]' },
        ],
        hints: [
          'Отсортируйте intervals по координате начала: Array.Sort(intervals, (a, b) => a[0].CompareTo(b[0])).',
          'Сравнивайте начало очередного отрезка с концом последнего добавленного в ответ. Если пересекаются — обновите конец через Math.Max!',
        ],
        starterCode: `public class Solution
{
    public int[][] Merge(int[][] intervals)
    {
        // Ваш код на C# здесь
        return Array.Empty<int[]>();
    }
}`,
        solutionCode: `public class Solution
{
    public int[][] Merge(int[][] intervals)
    {
        if (intervals.Length <= 1) return intervals;
        Array.Sort(intervals, (a, b) => a[0].CompareTo(b[0]));

        var merged = new List<int[]> { new[] { intervals[0][0], intervals[0][1] } };
        for (int i = 1; i < intervals.Length; i++)
        {
            var last = merged[^1];
            if (intervals[i][0] <= last[1])
                last[1] = Math.Max(last[1], intervals[i][1]);
            else
                merged.Add(new[] { intervals[i][0], intervals[i][1] });
        }
        return merged.ToArray();
    }
}`,
        solutionExplanation: {
          simple: 'Выстраиваем отрезки по времени начала. Если новый отрезок начался раньше, чем закончился текущий — просто «растягиваем» текущий до большего из концов.',
          complex: 'Сортировка по началу гарантирует, что каждый новый отрезок может пересечься только с последним в результирующем списке. Math.Max корректно обрабатывает вложенные отрезки вроде [1,10] и [2,5].',
          timeComplexity: 'O(n log n)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Базовый пример", "[[1,3],[2,6],[8,10],[15,18]]", "[[1,6],[8,10],[15,18]]", () => {
            var res = sol.Merge(new[] { new[]{1,3}, new[]{2,6}, new[]{8,10}, new[]{15,18} });
            var exp = new[] { new[]{1,6}, new[]{8,10}, new[]{15,18} };
            return (TestHelpers.JaggedIntEq(res, exp), TestHelpers.Fmt(res));
        });
        RunCase("Касание в точке", "[[1,4],[4,5]]", "[[1,5]]", () => {
            var res = sol.Merge(new[] { new[]{1,4}, new[]{4,5} });
            var exp = new[] { new[]{1,5} };
            return (TestHelpers.JaggedIntEq(res, exp), TestHelpers.Fmt(res));
        });
        RunCase("Вложенные и несортированные", "[[1,10],[5,6],[2,4]]", "[[1,10]]", () => {
            var res = sol.Merge(new[] { new[]{1,10}, new[]{5,6}, new[]{2,4} });
            var exp = new[] { new[]{1,10} };
            return (TestHelpers.JaggedIntEq(res, exp), TestHelpers.Fmt(res));
        });`,
      },
      {
        id: 'iv-meeting-rooms',
        patternId: 'intervals-sweep',
        title: 'Максимум гостей в отеле / Переговорные комнаты',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Тинькофф'],
        statement:
          'Дан список интервалов встреч intervals[i] = [start_i, end_i]. Найдите минимальное количество переговорных комнат, чтобы провести все встречи (то есть максимум одновременно идущих встреч). Если одна встреча заканчивается в момент t, а другая начинается в момент t, они могут использовать одну комнату.',
        constraints: ['0 <= intervals.Length <= 10^5', '0 <= start_i < end_i <= 10^9'],
        examples: [
          { input: 'intervals = [[0,30],[5,10],[15,20]]', output: '2' },
          { input: 'intervals = [[1,5],[5,8],[8,10]]', output: '1', explanation: 'Все встречи идут стык в стык — хватит 1 комнаты' },
        ],
        hints: [
          'Создайте список событий (time, delta): (start, +1) и (end, -1).',
          'Отсортируйте по time; при равном time событие -1 должно идти РАНЬШЕ +1!',
        ],
        starterCode: `public class Solution
{
    public int MinMeetingRooms(int[][] intervals)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int MinMeetingRooms(int[][] intervals)
    {
        var events = new List<(int time, int delta)>(intervals.Length * 2);
        foreach (var iv in intervals)
        {
            events.Add((iv[0], +1));
            events.Add((iv[1], -1));
        }

        events.Sort((a, b) => a.time != b.time
            ? a.time.CompareTo(b.time)
            : a.delta.CompareTo(b.delta));

        int cur = 0, best = 0;
        foreach (var (_, delta) in events)
        {
            cur += delta;
            if (cur > best) best = cur;
        }
        return best;
    }
}`,
        solutionExplanation: {
          simple: 'Считаем, сколько комнат занято в каждый момент времени: встреча началась (+1), закончилась (-1). Максимум счётчика — ответ.',
          complex: 'Сканирующая прямая обрабатывает 2n событий. Сортировка a.delta.CompareTo(b.delta) ставит -1 перед +1 при равном времени, гарантируя переиспользование освободившейся комнаты.',
          timeComplexity: 'O(n log n)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Пересечение встреч", "[[0,30],[5,10],[15,20]]", "2", () => {
            var res = sol.MinMeetingRooms(new[] { new[]{0,30}, new[]{5,10}, new[]{15,20} });
            return (res == 2, res.ToString());
        });
        RunCase("Стык в стык", "[[1,5],[5,8],[8,10]]", "1", () => {
            var res = sol.MinMeetingRooms(new[] { new[]{1,5}, new[]{5,8}, new[]{8,10} });
            return (res == 1, res.ToString());
        });
        RunCase("Все одновременно", "[[1,10],[2,9],[3,8],[4,7]]", "4", () => {
            var res = sol.MinMeetingRooms(new[] { new[]{1,10}, new[]{2,9}, new[]{3,8}, new[]{4,7} });
            return (res == 4, res.ToString());
        });
        RunCase("Нет встреч", "[]", "0", () => {
            var res = sol.MinMeetingRooms(Array.Empty<int[]>());
            return (res == 0, res.ToString());
        });`,
      },
    ],
  },
];

