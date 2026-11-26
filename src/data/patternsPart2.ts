import { AlgorithmPattern } from '../types';

export const PATTERNS_PART_2: AlgorithmPattern[] = [
  {
    id: 'binary-search',
    order: 5,
    title: 'Бинарный поиск',
    englishTitle: 'Binary Search & BS on Answer',
    fromVideo: true,
    level: 'Базовый',
    relatedDS: ['array'],
    triggers: [
      'Отсортированный массив или повернутый отсортированный массив',
      '«Найдите минимальную скорость / вместимость / время, чтобы успеть за H часов» (Бинпоиск по ответу!)',
      'Нужно быстрее O(n) → O(log n)',
      'Монотонная функция вида [false, false, false, true, true, true]',
    ],
    simple: {
      analogyTitle: 'Поиск нужной страницы в толстой книге на 1000 страниц',
      analogy:
        'Если вам нужно открыть 730-ю страницу, вы никогда не листаете книгу с 1-й страницы подряд! Вы открываете ровно посередине (500) → мало → отбрасываете всю левую половину! Открываете середину правой половины (750) → много → отбрасываете всё после 750! Всего за 10 шагов вы найдёте нужную страницу среди 1000, а среди миллиарда — за 30 шагов! А «бинарный поиск по ответу» — это когда мы угадываем сам ответ (например, скорость поедания бананов) и проверяем: «успеем ли с такой скоростью?».',
      realLifeExamples: [
        'Игра «Угадай число от 1 до 100» за 7 попыток.',
        'Команда git bisect — поиск коммита, сломавшего сборку, делением истории пополам.',
        'Подбор минимальной грузоподъёмности корабля, чтобы перевезти груз за D дней.',
      ],
      keyTakeaway:
        'Бинарный поиск применим ВЕЗДЕ, где есть монотонность: «нет, нет, нет, ДА, да, да» — ищите границу перехода!',
    },
    complex: {
      intuition:
        'Самый надёжный и безбажный шаблон (Leftmost / Lower Bound): поддерживайте инвариант [left, right], ищем ПЕРВОЕ значение, где предикат Check(mid) == true. Если Check(mid) истинно — ответ ≤ mid, значит right = mid (не отбрасываем mid!). Иначе ответ строго больше mid → left = mid + 1. Цикл while (left < right) гарантированно завершится без бесконечного зацикливания!',
      complexityGain: 'Сокращает поиск с O(n) до O(log n). Для бинпоиска по ответу: O(n · log(MaxAnswer)).',
      edgeCases: [
        'Переполнение int: всегда пишите int mid = left + (right - left) / 2 вместо (left + right) / 2!',
        'Бесконечный цикл при left = mid без +1 (когда осталось 2 элемента, mid == left). Используйте шаблон left < right с right = mid и left = mid + 1.',
        'Проверка после цикла: действительно ли nums[left] == target (элемент может отсутствовать!).',
      ],
      csharpTemplate: `// Универсальный Lower Bound (первое i, где condition(i) == true)
int left = minPossible, right = maxPossible;
while (left < right)
{
    int mid = left + (right - left) / 2;
    if (IsGood(mid))
        right = mid;     // mid подходит, ищем ещё левее
    else
        left = mid + 1;  // mid не подходит, отбрасываем вместе с левой частью
}
return left;`,
    },
    visualSteps: [
      {
        title: 'Ищем первое вхождение 5 в [1, 3, 5, 5, 5, 8, 9]',
        description: 'L=0, R=6, mid=3. nums[3]=5 >= 5 → сдвигаем R = mid (3), чтобы найти ещё более левую пятёрку!',
        array: [1, 3, 5, 5, 5, 8, 9],
        pointers: [
          { index: 0, label: 'L', color: '#38bdf8' },
          { index: 3, label: 'M', color: '#f59e0b' },
          { index: 6, label: 'R', color: '#f472b6' },
        ],
        extraNote: 'nums[3] >= 5 → R = 3 (правую половину отбросили!)',
      },
      {
        title: 'Сужаем [0..3] → L=2, R=2',
        description: 'mid=1 (3 < 5) → L=2. Далее mid=2 (5 >= 5) → R=2. L == R == 2 — нашли самое левое вхождение!',
        array: [1, 3, 5, 5, 5, 8, 9],
        pointers: [{ index: 2, label: 'L=R', color: '#22c55e' }],
        highlights: [{ index: 2, color: '#22c55e' }],
        extraNote: 'Первый индекс числа 5 равен 2!',
      },
    ],
    problems: [
      {
        id: 'bs-first-occurrence',
        patternId: 'binary-search',
        title: 'Первое вхождение числа (Lower Bound)',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Ozon', 'VK'],
        statement:
          'Дан отсортированный массив целых чисел nums (может содержать дубликаты) и число target. Найдите ИНДЕКС ПЕРВОГО вхождения target в массиве за O(log n). Если target отсутствует — верните -1.',
        constraints: ['0 <= nums.Length <= 10^5', 'Массив отсортирован по неубыванию'],
        examples: [
          { input: 'nums = [1, 3, 5, 5, 5, 8, 9], target = 5', output: '2' },
          { input: 'nums = [1, 2, 4], target = 3', output: '-1' },
        ],
        hints: [
          'Используйте шаблон while (left < right): если nums[mid] >= target, ставьте right = mid, иначе left = mid + 1.',
          'После цикла обязательно проверьте, что массив не пуст и nums[left] == target.',
        ],
        starterCode: `public class Solution
{
    public int FindFirst(int[] nums, int target)
    {
        // Ваш код на C# здесь
        return -1;
    }
}`,
        solutionCode: `public class Solution
{
    public int FindFirst(int[] nums, int target)
    {
        if (nums.Length == 0) return -1;
        int left = 0, right = nums.Length - 1;
        while (left < right)
        {
            int mid = left + (right - left) / 2;
            if (nums[mid] >= target)
                right = mid;
            else
                left = mid + 1;
        }
        return nums[left] == target ? left : -1;
    }
}`,
        solutionExplanation: {
          simple: 'Даже когда нашли target посередине, не останавливаемся — сдвигаем правую границу на mid и проверяем, нет ли такого же числа левее.',
          complex: 'Шаблон Lower Bound гарантирует, что при выходе из цикла left указывает на минимальный индекс с nums[i] >= target (или последний индекс массива).',
          timeComplexity: 'O(log n)',
          spaceComplexity: 'O(1)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Дубликаты", "nums=[1,3,5,5,5,8,9], target=5", "2", () => {
            var res = sol.FindFirst(new[] { 1, 3, 5, 5, 5, 8, 9 }, 5);
            return (res == 2, res.ToString());
        });
        RunCase("Элемент отсутствует", "nums=[1,2,4], target=3", "-1", () => {
            var res = sol.FindFirst(new[] { 1, 2, 4 }, 3);
            return (res == -1, res.ToString());
        });
        RunCase("Все одинаковые", "nums=[7,7,7,7], target=7", "0", () => {
            var res = sol.FindFirst(new[] { 7, 7, 7, 7 }, 7);
            return (res == 0, res.ToString());
        });
        RunCase("Пустой массив", "nums=[], target=1", "-1", () => {
            var res = sol.FindFirst(Array.Empty<int>(), 1);
            return (res == -1, res.ToString());
        });`,
      },
      {
        id: 'bs-koko-bananas',
        patternId: 'binary-search',
        title: 'Бинарный поиск по ответу: Коко ест бананы',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Amazon'],
        statement:
          'Есть n кучек бананов piles[i]. Охранники вернутся через h часов. За 1 час Коко может выбрать одну кучку и съесть k бананов (если в кучке меньше k, она съедает всю кучку и отдыхает до конца часа). Найдите МИНИМАЛЬНУЮ целую скорость k, с которой Коко успеет съесть все бананы за h часов.',
        constraints: ['1 <= piles.Length <= 10^4', 'piles.Length <= h <= 10^9', '1 <= piles[i] <= 10^9'],
        examples: [
          { input: 'piles = [3, 6, 7, 11], h = 8', output: '4', explanation: 'При k=4: ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8 <= 8' },
          { input: 'piles = [30, 11, 23, 4, 20], h = 5', output: '30' },
        ],
        hints: [
          'Минимальная скорость = 1, максимальная = piles.Max().',
          'Функция CanFinish(k) монотонна: если успевает со скоростью k, успеет и с любой большей! Считайте часы как long: (pile + k - 1) / k.',
        ],
        starterCode: `public class Solution
{
    public int MinEatingSpeed(int[] piles, int h)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int MinEatingSpeed(int[] piles, int h)
    {
        int left = 1, right = 0;
        foreach (int p in piles)
            if (p > right) right = p;

        while (left < right)
        {
            int mid = left + (right - left) / 2;
            long hours = 0;
            foreach (int p in piles)
                hours += (p + mid - 1L) / mid;

            if (hours <= h)
                right = mid;
            else
                left = mid + 1;
        }
        return left;
    }
}`,
        solutionExplanation: {
          simple: 'Угадываем скорость k от 1 до самой большой кучки делением пополам. Успела за h часов — пробуем скорость поменьше; не успела — увеличиваем скорость.',
          complex: 'Целочисленное округление вверх (p + mid - 1L) / mid без float/Math.Ceiling избегает ошибок точности и работает быстрее. Использование long защищает от переполнения суммы часов.',
          timeComplexity: 'O(n · log(max(piles)))',
          spaceComplexity: 'O(1)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Пример 1", "piles=[3,6,7,11], h=8", "4", () => {
            var res = sol.MinEatingSpeed(new[] { 3, 6, 7, 11 }, 8);
            return (res == 4, res.ToString());
        });
        RunCase("Часов ровно как кучек", "piles=[30,11,23,4,20], h=5", "30", () => {
            var res = sol.MinEatingSpeed(new[] { 30, 11, 23, 4, 20 }, 5);
            return (res == 30, res.ToString());
        });
        RunCase("Пример 3", "piles=[30,11,23,4,20], h=6", "23", () => {
            var res = sol.MinEatingSpeed(new[] { 30, 11, 23, 4, 20 }, 6);
            return (res == 23, res.ToString());
        });`,
      },
    ],
  },
  {
    id: 'stack-pattern',
    order: 6,
    title: 'Стек и Монотонный стек',
    englishTitle: 'Stack & Monotonic Stack',
    fromVideo: true,
    level: 'Средний',
    relatedDS: ['stack', 'array'],
    triggers: [
      'Правильные скобочные последовательности (), [], {}',
      'Калькулятор, вложенные выражения, пути /a/../b',
      '«Найдите для каждого элемента ближайший больший / меньший справа (или слева)» → Монотонный стек!',
      'Максимальный прямоугольник в гистограмме, дождевая вода',
    ],
    simple: {
      analogyTitle: 'Очередь по росту и «зал ожидания» тёплого дня',
      analogy:
        'Представьте, что каждый день вы записываете температуру и ждёте, когда станет теплее. Холодные дни садятся в «зал ожидания» (стек) друг за другом: 73°, потом 72°, потом 69°. Как только приходит тёплый день 75°, он кричит в зал ожидания: «Кто ниже 75° — ваш тёплый день настал!». Выходят 69°, 72° и 73° — для всех них ответ найден мгновенно! А 75° сам садится в зал ожидания следующего ещё более тёплого дня.',
      realLifeExamples: [
        'Закрытие открытых тегов HTML / скобок в коде: последняя открытая закрывается первой.',
        'Задача «Ежедневные температуры»: сколько дней ждать потепления.',
        'Расчёт пролёта акций (Stock Span) и видимости зданий в городе.',
      ],
      keyTakeaway:
        'Если нужно найти «следующий больший/меньший элемент» для каждого элемента массива — это 100% Монотонный стек (храним индексы, работает за O(n)!).',
    },
    complex: {
      intuition:
        'В монотонном стеке элементы (обычно их индексы!) всегда упорядочены строго по убыванию (для поиска следующего большего) или возрастанию (для следующего меньшего). Когда приходит элемент, нарушающий монотонность, мы в цикле while снимаем элементы с вершины — именно текущий элемент является для них «ближайшим большим/меньшим»!',
      complexityGain: 'Убирает вложенный цикл поиска «вперёд до большего» — снижает сложность с O(n²) до O(n) (каждый индекс заходит и выходит из стека ≤ 1 раза).',
      edgeCases: [
        'В скобочных задачах не забудьте проверить в самом конце, что stack.Count == 0 (иначе "(" ошибочно вернёт true!).',
        'При закрывающей скобке сначала проверяйте stack.Count == 0, прежде чем делать Pop().',
      ],
      csharpTemplate: `// Монотонный стек: найти расстояние до ближайшего большего элемента справа
int[] ans = new int[nums.Length];
var stack = new Stack<int>(); // храним ИНДЕКСЫ!

for (int i = 0; i < nums.Length; i++)
{
    while (stack.Count > 0 && nums[i] > nums[stack.Peek()])
    {
        int prevIdx = stack.Pop();
        ans[prevIdx] = i - prevIdx;
    }
    stack.Push(i);
}`,
    },
    visualSteps: [
      {
        title: 'Температуры [73, 74, 71, 69, 75]',
        description: 'День 0 (73°) → в стек. День 1 (74° > 73°): снимаем 0, ответ[0] = 1-0 = 1. Кладём 1 (74°), 2 (71°), 3 (69°).',
        array: [73, 74, 71, 69, 75],
        pointers: [{ index: 3, label: 'i', color: '#38bdf8' }],
        stack: ['idx 1 (74°)', 'idx 2 (71°)', 'idx 3 (69°)'],
        extraNote: 'Стек убывает: 74 > 71 > 69',
      },
      {
        title: 'Пришёл тёплый день 4 (75°)!',
        description: '75° больше 69°, 71° и 74°! Снимаем всех троих разом и записываем разницу индексов: [1, 3, 2, 1, 0].',
        array: [73, 74, 71, 69, 75],
        pointers: [{ index: 4, label: '75°!', color: '#22c55e' }],
        highlights: [
          { index: 1, color: '#22c55e' },
          { index: 2, color: '#22c55e' },
          { index: 3, color: '#22c55e' },
        ],
        stack: ['idx 4 (75°)'],
        extraNote: 'Итоговый ответ: [1, 3, 2, 1, 0] за один проход O(n)!',
      },
    ],
    problems: [
      {
        id: 'st-valid-parens',
        patternId: 'stack-pattern',
        title: 'Правильная скобочная последовательность',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Сбер', 'VK', 'Amazon'],
        statement:
          'Дана строка s, состоящая только из символов "(", ")", "{", "}", "[" и "]". Определите, является ли строка корректной скобочной последовательностью: каждая открывающая скобка должна закрываться скобкой того же типа в правильном порядке.',
        constraints: ['1 <= s.Length <= 10^4'],
        examples: [
          { input: 's = "()[]{}"', output: 'true' },
          { input: 's = "([)]"', output: 'false' },
          { input: 's = "{[]}"', output: 'true' },
        ],
        hints: [
          'Трюк: при встрече открывающей скобки "(" можно сразу класть в стек ОЖИДАЕМУЮ закрывающую ")"!',
          'При встрече закрывающей проверьте, что стек не пуст и stack.Pop() == c. В конце верните stack.Count == 0.',
        ],
        starterCode: `public class Solution
{
    public bool IsValid(string s)
    {
        // Ваш код на C# здесь
        return false;
    }
}`,
        solutionCode: `public class Solution
{
    public bool IsValid(string s)
    {
        var stack = new Stack<char>();
        foreach (char c in s)
        {
            if (c == '(') stack.Push(')');
            else if (c == '[') stack.Push(']');
            else if (c == '{') stack.Push('}');
            else if (stack.Count == 0 || stack.Pop() != c)
                return false;
        }
        return stack.Count == 0;
    }
}`,
        solutionExplanation: {
          simple: 'Когда открываем коробку — кладём напоминание, какую крышку ждём. Когда приходит крышка — она должна совпасть с верхней в стопке. В конце стопка должна опустеть.',
          complex: 'Кладём ожидаемую закрывающую скобку прямо при Push — это избавляет от отдельного словаря пар и делает проверку закрытия в одну строку.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Разные скобки", "s=\\"()[]{}\\"", "true", () => {
            var res = sol.IsValid("()[]{}");
            return (res == true, TestHelpers.Fmt(res));
        });
        RunCase("Вложенные", "s=\\"{[]}\\"", "true", () => {
            var res = sol.IsValid("{[]}");
            return (res == true, TestHelpers.Fmt(res));
        });
        RunCase("Перекрёстные", "s=\\"([)]\\"", "false", () => {
            var res = sol.IsValid("([)]");
            return (res == false, TestHelpers.Fmt(res));
        });
        RunCase("Незакрытая", "s=\\"(((\\"", "false", () => {
            var res = sol.IsValid("(((");
            return (res == false, TestHelpers.Fmt(res));
        });
        RunCase("Начинается с закрывающей", "s=\\"]\\"", "false", () => {
            var res = sol.IsValid("]");
            return (res == false, TestHelpers.Fmt(res));
        });`,
      },
      {
        id: 'st-daily-temperatures',
        patternId: 'stack-pattern',
        title: 'Ежедневные температуры (Монотонный стек)',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Google', 'Тинькофф'],
        statement:
          'Дан массив дневных температур temperatures. Верните массив answer такой же длины, где answer[i] — сколько дней нужно ждать после i-го дня, чтобы наступила более высокая температура. Если такого дня не будет — запишите 0.',
        constraints: ['1 <= temperatures.Length <= 10^5', '30 <= temperatures[i] <= 100'],
        examples: [
          { input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]' },
          { input: 'temperatures = [30,40,50,60]', output: '[1,1,1,0]' },
        ],
        hints: [
          'Храните в Stack<int> индексы дней, для которых мы ещё не нашли более тёплый день.',
          'Пока стек не пуст и temperatures[i] > temperatures[stack.Peek()], достаём индекс prev = stack.Pop() и ставим answer[prev] = i - prev.',
        ],
        starterCode: `public class Solution
{
    public int[] DailyTemperatures(int[] temperatures)
    {
        // Ваш код на C# здесь
        return Array.Empty<int>();
    }
}`,
        solutionCode: `public class Solution
{
    public int[] DailyTemperatures(int[] temperatures)
    {
        int n = temperatures.Length;
        int[] ans = new int[n];
        var stack = new Stack<int>();

        for (int i = 0; i < n; i++)
        {
            while (stack.Count > 0 && temperatures[i] > temperatures[stack.Peek()])
            {
                int prev = stack.Pop();
                ans[prev] = i - prev;
            }
            stack.Push(i);
        }
        return ans;
    }
}`,
        solutionExplanation: {
          simple: 'Недождавшиеся тепла дни сидят в стеке по убыванию температуры. Как только приходит жаркий день — он сразу «освобождает» всех более холодных на вершине.',
          complex: 'Амортизированный анализ: каждый из n индексов попадает в стек ровно 1 раз и извлекается не более 1 раз → суммарно ≤ 2n операций стека = O(n).',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Классический", "[73,74,75,71,69,72,76,73]", "[1, 1, 4, 2, 1, 1, 0, 0]", () => {
            var res = sol.DailyTemperatures(new[] { 73, 74, 75, 71, 69, 72, 76, 73 });
            return (TestHelpers.IntArrayEq(res, new[] { 1, 1, 4, 2, 1, 1, 0, 0 }), TestHelpers.Fmt(res));
        });
        RunCase("Возрастание", "[30,40,50,60]", "[1, 1, 1, 0]", () => {
            var res = sol.DailyTemperatures(new[] { 30, 40, 50, 60 });
            return (TestHelpers.IntArrayEq(res, new[] { 1, 1, 1, 0 }), TestHelpers.Fmt(res));
        });
        RunCase("Убывание", "[80,70,60]", "[0, 0, 0]", () => {
            var res = sol.DailyTemperatures(new[] { 80, 70, 60 });
            return (TestHelpers.IntArrayEq(res, new[] { 0, 0, 0 }), TestHelpers.Fmt(res));
        });`,
      },
    ],
  },
  {
    id: 'prefix-sum',
    order: 7,
    title: 'Префиксный массив',
    englishTitle: 'Prefix Sums',
    fromVideo: true,
    level: 'Базовый',
    relatedDS: ['array', 'hash-table'],
    triggers: [
      'Много запросов суммы (или XOR / количества нулей) на отрезках [L, R]',
      'Найти количество подмассивов с суммой K (с отрицательными числами!)',
      'Произведение всех элементов кроме текущего',
      'Баланс 0 и 1 на подмассиве (заменяем 0 на -1 → ищем сумму 0!)',
    ],
    simple: {
      analogyTitle: 'Счётчик пробега (одометр) автомобиля',
      analogy:
        'Как узнать, сколько километров вы проехали с 3-го по 7-й день путешествия? Можно складывать дневные пробеги за 3-й, 4-й, 5-й, 6-й и 7-й дни каждый раз заново. А можно просто посмотреть показания одометра в конце 7-го дня и вычесть показания в конце 2-го дня — ОДНО вычитание! Префиксный массив — это и есть одометр: prefix[i] хранит общую сумму первых i элементов с самого начала.',
      realLifeExamples: [
        'Расход электроэнергии за месяц = показание счётчика на 31-е минус показание на 1-е.',
        'Подсчёт количества гласных на любом срезе строки за O(1).',
        'Поиск подмассивов с суммой K: если текущий пробег = 15, а нужна дистанция 7, ищем в прошлом точку с пробегом 15 - 7 = 8!',
      ],
      keyTakeaway:
        'Сумма на отрезке [L..R] = prefix[R + 1] - prefix[L] за мгновенные O(1)! А в связке с Dictionary решает сложнейшие задачи на подмассивы с отрицательными числами за O(n).',
    },
    complex: {
      intuition:
        'Храните массив prefix длины n + 1, где prefix[0] = 0, а prefix[i + 1] = prefix[i] + nums[i]. Нулевой элемент в начале убирает проверку if (L == 0)! В связке с хэш-таблицей (Prefix Sum + HashMap): сумма подмассива [i..j] равна K ⇔ prefix[j+1] - prefix[i] == K ⇔ prefix[i] == currentSum - K. Значит достаточно считать, сколько раз в прошлом встречалась префиксная сумма (currentSum - K)!',
      complexityGain: 'Отвечает на Q запросов суммы отрезка за O(n + Q) вместо O(n · Q); подсчёт подмассивов с суммой K — за O(n) вместо O(n²).',
      edgeCases: [
        'В связке Prefix + Dictionary ВСЕГДА инициализируйте словарь записью { 0: 1 } (пустой префикс с суммой 0 встретился 1 раз — нужен для подмассивов, начинающихся с индекса 0!).',
        'Осторожно с переполнением int — при больших числах используйте long[] prefix.',
      ],
      csharpTemplate: `// 1) Классический префиксный массив длины n + 1
int[] pref = new int[nums.Length + 1];
for (int i = 0; i < nums.Length; i++)
    pref[i + 1] = pref[i] + nums[i];
// Сумма на [L..R] включительно:
int rangeSum = pref[R + 1] - pref[L];

// 2) Prefix Sum + Dictionary (подмассивы с суммой K)
var counts = new Dictionary<int, int> { [0] = 1 };
int curSum = 0, total = 0;
foreach (int x in nums)
{
    curSum += x;
    total += counts.GetValueOrDefault(curSum - k);
    counts[curSum] = counts.GetValueOrDefault(curSum) + 1;
}`,
    },
    visualSteps: [
      {
        title: 'Строим префиксный массив для [3, 1, 4, 2, 5]',
        description: 'prefix[0] = 0, далее накапливаем: [0, 3, 4, 8, 10, 15].',
        array: [3, 1, 4, 2, 5],
        secondaryArray: [0, 3, 4, 8, 10, 15],
        extraNote: 'Сверху исходный массив, снизу prefix[] (длина n + 1)',
      },
      {
        title: 'Запрос суммы на отрезке [1..3] (элементы 1, 4, 2)',
        description: 'prefix[3 + 1] - prefix[1] = prefix[4] - prefix[1] = 10 - 3 = 7 за O(1)!',
        array: [3, 1, 4, 2, 5],
        secondaryArray: [0, 3, 4, 8, 10, 15],
        window: { start: 1, end: 3 },
        extraNote: '10 - 3 = 7 (1 + 4 + 2 = 7) — одно вычитание!',
      },
    ],
    problems: [
      {
        id: 'ps-range-queries',
        patternId: 'prefix-sum',
        title: 'Запросы сумм на отрезках',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Сбер'],
        statement:
          'Дан массив целых чисел nums и массив запросов queries, где queries[i] = [L, R]. Для каждого запроса найдите сумму элементов nums[L] + nums[L+1] + ... + nums[R]. Решите за O(n + q).',
        constraints: ['1 <= nums.Length <= 10^5', '1 <= queries.Length <= 10^5', '0 <= L <= R < nums.Length'],
        examples: [
          { input: 'nums = [3, 1, 4, 2, 5], queries = [[1,3],[0,4],[2,2]]', output: '[7, 15, 4]' },
        ],
        hints: [
          'Постройте массив prefix длины nums.Length + 1 с prefix[0] = 0.',
          'Ответ на запрос [L, R] равен prefix[R + 1] - prefix[L].',
        ],
        starterCode: `public class Solution
{
    public int[] RangeSums(int[] nums, int[][] queries)
    {
        // Ваш код на C# здесь
        return Array.Empty<int>();
    }
}`,
        solutionCode: `public class Solution
{
    public int[] RangeSums(int[] nums, int[][] queries)
    {
        int[] pref = new int[nums.Length + 1];
        for (int i = 0; i < nums.Length; i++)
            pref[i + 1] = pref[i] + nums[i];

        int[] ans = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            int l = queries[i][0], r = queries[i][1];
            ans[i] = pref[r + 1] - pref[l];
        }
        return ans;
    }
}`,
        solutionExplanation: {
          simple: 'За один проход считаем накопленные суммы (одометр), затем на каждый запрос отвечаем одним вычитанием.',
          complex: 'Предподсчёт занимает O(n) времени и O(n) памяти; каждый из q запросов обрабатывается строго за O(1).',
          timeComplexity: 'O(n + q)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Три запроса", "nums=[3,1,4,2,5], queries=[[1,3],[0,4],[2,2]]", "[7, 15, 4]", () => {
            var res = sol.RangeSums(new[] { 3, 1, 4, 2, 5 }, new[] { new[]{1,3}, new[]{0,4}, new[]{2,2} });
            return (TestHelpers.IntArrayEq(res, new[] { 7, 15, 4 }), TestHelpers.Fmt(res));
        });
        RunCase("С отрицательными", "nums=[-2,0,3,-5,2,-1], queries=[[0,2],[2,5],[0,5]]", "[1, -1, -3]", () => {
            var res = sol.RangeSums(new[] { -2, 0, 3, -5, 2, -1 }, new[] { new[]{0,2}, new[]{2,5}, new[]{0,5} });
            return (TestHelpers.IntArrayEq(res, new[] { 1, -1, -3 }), TestHelpers.Fmt(res));
        });`,
      },
      {
        id: 'ps-subarray-sum-k',
        patternId: 'prefix-sum',
        title: 'Количество подмассивов с суммой K',
        difficulty: 'Средняя',
        companies: ['Яндекс', 'Meta', 'Google', 'Авито'],
        statement:
          'Дан массив целых чисел nums (может содержать отрицательные числа и нули!) и число k. Верните общее количество непрерывных подмассивов, сумма элементов которых равна k.',
        constraints: ['1 <= nums.Length <= 2 * 10^4', '-1000 <= nums[i] <= 1000'],
        examples: [
          { input: 'nums = [1, 1, 1], k = 2', output: '2', explanation: '[1,1] с индекса 0 и [1,1] с индекса 1' },
          { input: 'nums = [1, 2, 3, -3, 3], k = 3', output: '5' },
        ],
        hints: [
          'Плавающее окно тут НЕ работает из-за отрицательных чисел! Нужны Префиксные суммы + Dictionary<int, int>.',
          'Положите в словарь { 0: 1 }. На каждом шаге прибавляйте к ответу counts[curSum - k], затем увеличивайте counts[curSum].',
        ],
        starterCode: `public class Solution
{
    public int SubarraySum(int[] nums, int k)
    {
        // Ваш код на C# здесь
        return 0;
    }
}`,
        solutionCode: `public class Solution
{
    public int SubarraySum(int[] nums, int k)
    {
        var counts = new Dictionary<int, int> { [0] = 1 };
        int sum = 0, ans = 0;

        foreach (int num in nums)
        {
            sum += num;
            if (counts.TryGetValue(sum - k, out int freq))
                ans += freq;
            counts[sum] = counts.GetValueOrDefault(sum) + 1;
        }
        return ans;
    }
}`,
        solutionExplanation: {
          simple: 'Если текущая накопленная сумма равна S, то любой отрезок, заканчивающийся здесь и дающий K, должен начинаться сразу после префикса с суммой S - K. Словарь мгновенно говорит, сколько раз S - K встречалось раньше!',
          complex: 'Начальное состояние counts[0] = 1 учитывает префиксы от самого начала массива (когда sum == k → sum - k == 0). Это классическая задача с собеседований в Яндекс.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Единицы", "nums=[1,1,1], k=2", "2", () => {
            var res = sol.SubarraySum(new[] { 1, 1, 1 }, 2);
            return (res == 2, res.ToString());
        });
        RunCase("С отрицательными", "nums=[1,2,3,-3,3], k=3", "5", () => {
            var res = sol.SubarraySum(new[] { 1, 2, 3, -3, 3 }, 3);
            return (res == 5, res.ToString());
        });
        RunCase("Нули", "nums=[0,0,0], k=0", "6", () => {
            var res = sol.SubarraySum(new[] { 0, 0, 0 }, 0);
            return (res == 6, res.ToString());
        });`,
      },
    ],
  },
  {
    id: 'linked-list-pattern',
    order: 8,
    title: 'Односвязный список',
    englishTitle: 'Linked List Patterns',
    fromVideo: true,
    level: 'Базовый',
    relatedDS: ['linked-list'],
    triggers: [
      'Дан ListNode head — нужно развернуть, слить, удалить или найти середину',
      'Проверить наличие цикла в списке за O(1) памяти',
      'Найти k-й элемент с конца за один проход',
      'Переставить узлы местами без выделения новой памяти',
    ],
    simple: {
      analogyTitle: 'Бегуны на стадионе и перецепка стрелок',
      analogy:
        'Как проверить, зациклена ли беговая дорожка в темноте, не оставляя меток? Выпустите двух бегунов: Черепаха делает 1 шаг, Заяц — 2 шага. Если дорожка прямая, Заяц добежит до финиша (null). Если дорожка закольцована — Заяц неизбежно догонит Черепаху со спины! А чтобы развернуть цепочку стрелок A → B → C, вы просто перецепляете каждую стрелку назад, предварительно запомнив, кто стоял впереди, чтобы не потерять хвост.',
      realLifeExamples: [
        'Поиск середины списка: когда Заяц добежал до конца, Черепаха стоит ровно посередине!',
        'Удаление N-го узла с конца: даём первому бегуну фору в N шагов, затем бежим вместе.',
        'Dummy-узел — «фиктивный локомотив», чтобы с первым вагоном работать точно так же, как со всеми остальными.',
      ],
      keyTakeaway:
        'Три кита всех задач на списки: 1) Dummy-узел, 2) Разворот через (prev, curr, next), 3) Быстрый и медленный указатели (Заяц и Черепаха).',
    },
    complex: {
      intuition:
        'Алгоритм Флойда (Fast & Slow Pointers): slow = slow.next; fast = fast.next.next. Если цикл длины C существует, относительная скорость сближения равна 1 узлу за шаг — встреча гарантирована за O(n) и O(1) памяти. Для разворота in-place поддерживаем prev (уже развёрнутая часть) и curr (оставшаяся часть).',
      complexityGain: 'Решает поиск цикла и середины за O(n) времени и O(1) памяти (без HashSet<ListNode> за O(n) памяти).',
      edgeCases: [
        'В цикле с быстрым указателем всегда проверяйте while (fast != null && fast.next != null).',
        'Пустой список (head == null) и список из 1 элемента (head.next == null).',
        'При развороте не забудьте вернуть prev (а не curr, который стал null!).',
      ],
      csharpTemplate: `// 1) Итеративный разворот списка in-place O(1)
ListNode prev = null, curr = head;
while (curr != null)
{
    ListNode next = curr.next; // 1. запомнили хвост
    curr.next = prev;          // 2. развернули стрелку
    prev = curr;               // 3. сдвинули prev
    curr = next;               // 4. пошли дальше
}
return prev;`,
    },
    visualSteps: [
      {
        title: 'Разворот: 1 → 2 → 3 → null',
        description: 'prev = null, curr = 1. Сохраняем next = 2, перенаправляем 1 → null, двигаем prev=1, curr=2.',
        array: ['null', '1', '2', '3'],
        pointers: [
          { index: 0, label: 'prev', color: '#38bdf8' },
          { index: 1, label: 'curr', color: '#f59e0b' },
          { index: 2, label: 'next', color: '#a78bfa' },
        ],
        extraNote: '1 теперь указывает на null',
      },
      {
        title: 'Финал: null ← 1 ← 2 ← 3',
        description: 'Повторяем для 2 и 3. Когда curr == null, prev указывает на новую голову — узел 3!',
        array: ['3', '2', '1', 'null'],
        pointers: [{ index: 0, label: 'prev (head)', color: '#22c55e' }],
        highlights: [
          { index: 0, color: '#22c55e' },
          { index: 1, color: '#22c55e' },
          { index: 2, color: '#22c55e' },
        ],
        extraNote: 'Возвращаем prev → [3, 2, 1]',
      },
    ],
    problems: [
      {
        id: 'll-reverse',
        patternId: 'linked-list-pattern',
        title: 'Разворот односвязного списка',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Google', 'VK', 'Сбер'],
        statement:
          'Дана голова односвязного списка ListNode head (класс ListNode { public int val; public ListNode next; } уже объявлен в окружении). Разверните список на месте и верните новую голову.',
        constraints: ['0 <= количество узлов <= 5000', 'Память O(1)'],
        examples: [
          { input: 'head = [1, 2, 3, 4, 5]', output: '[5, 4, 3, 2, 1]' },
          { input: 'head = []', output: '[]' },
        ],
        hints: [
          'Заведите ListNode prev = null, curr = head.',
          'Внутри while (curr != null): запомните next = curr.next, сделайте curr.next = prev, затем prev = curr и curr = next.',
        ],
        starterCode: `public class Solution
{
    // ListNode уже определён: public int val; public ListNode next;
    public ListNode ReverseList(ListNode head)
    {
        // Ваш код на C# здесь
        return head;
    }
}`,
        solutionCode: `public class Solution
{
    public ListNode ReverseList(ListNode head)
    {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null)
        {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`,
        solutionExplanation: {
          simple: 'Идём по цепочке и аккуратно поворачиваем каждую стрелку в обратную сторону, держа в руке ссылку на следующий узел.',
          complex: 'Итеративный разворот работает за O(n) времени и строго O(1) памяти (в отличие от рекурсивного, который тратит O(n) стека вызовов).',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("5 узлов", "head=[1,2,3,4,5]", "[5, 4, 3, 2, 1]", () => {
            var res = TestHelpers.ListToArray(sol.ReverseList(TestHelpers.BuildList(new[] { 1, 2, 3, 4, 5 })));
            return (TestHelpers.IntArrayEq(res, new[] { 5, 4, 3, 2, 1 }), TestHelpers.Fmt(res));
        });
        RunCase("1 узел", "head=[42]", "[42]", () => {
            var res = TestHelpers.ListToArray(sol.ReverseList(TestHelpers.BuildList(new[] { 42 })));
            return (TestHelpers.IntArrayEq(res, new[] { 42 }), TestHelpers.Fmt(res));
        });
        RunCase("Пустой список", "head=[]", "[]", () => {
            var res = TestHelpers.ListToArray(sol.ReverseList(null));
            return (TestHelpers.IntArrayEq(res, Array.Empty<int>()), TestHelpers.Fmt(res));
        });`,
      },
      {
        id: 'll-has-cycle',
        patternId: 'linked-list-pattern',
        title: 'Проверка цикла в списке (Заяц и Черепаха)',
        difficulty: 'Легкая',
        companies: ['Яндекс', 'Amazon', 'Microsoft'],
        statement:
          'Дана голова односвязного списка head. Определите, есть ли в списке цикл (то есть существует ли узел, до которого можно дойти повторно, непрерывно переходя по ссылкам next). Решите за O(1) дополнительной памяти.',
        constraints: ['0 <= количество узлов <= 10^4', 'Ограничение по памяти: O(1)'],
        examples: [
          { input: 'head = [3, 2, 0, -4], хвост ссылается на индекс 1', output: 'true' },
          { input: 'head = [1, 2, 3], без цикла', output: 'false' },
        ],
        hints: [
          'Создайте два указателя slow = head и fast = head.',
          'Пока fast != null && fast.next != null: двигайте slow на 1 шаг, fast на 2 шага. Если slow == fast — цикл найден!',
        ],
        starterCode: `public class Solution
{
    public bool HasCycle(ListNode head)
    {
        // Ваш код на C# здесь
        return false;
    }
}`,
        solutionCode: `public class Solution
{
    public bool HasCycle(ListNode head)
    {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null)
        {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast)
                return true;
        }
        return false;
    }
}`,
        solutionExplanation: {
          simple: 'Заяц бежит вдвое быстрее Черепахи. Если дорога прямая — Заяц упрётся в тупик (null). Если дорога круглая — Заяц обязательно догонит Черепаху!',
          complex: 'Алгоритм Флойда гарантирует обнаружение цикла за ≤ n + C шагов при O(1) памяти. Сравнение slow == fast в C# сравнивает ссылки на объекты ListNode.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
        },
        harnessBody: `
        var sol = new Solution();
        RunCase("Есть цикл (pos=1)", "nodes=[3,2,0,-4], pos=1", "true", () => {
            var res = sol.HasCycle(TestHelpers.BuildCycleList(new[] { 3, 2, 0, -4 }, 1));
            return (res == true, TestHelpers.Fmt(res));
        });
        RunCase("Цикл на голову (pos=0)", "nodes=[1,2], pos=0", "true", () => {
            var res = sol.HasCycle(TestHelpers.BuildCycleList(new[] { 1, 2 }, 0));
            return (res == true, TestHelpers.Fmt(res));
        });
        RunCase("Без цикла", "nodes=[1,2,3,4], pos=-1", "false", () => {
            var res = sol.HasCycle(TestHelpers.BuildCycleList(new[] { 1, 2, 3, 4 }, -1));
            return (res == false, TestHelpers.Fmt(res));
        });
        RunCase("Пустой список", "nodes=[]", "false", () => {
            var res = sol.HasCycle(null);
            return (res == false, TestHelpers.Fmt(res));
        });`,
      },
    ],
  },
];

