import { PATTERNS_PART_1 } from './patternsPart1';
import { PATTERNS_PART_2 } from './patternsPart2';
import { PATTERNS_PART_3 } from './patternsPart3';
import { AlgorithmPattern, InterviewSignal } from '../types';

export const VIDEO_URL = 'https://www.youtube.com/watch?v=cpuRbnWEPio';

export const ALGORITHM_PATTERNS: AlgorithmPattern[] = [
  ...PATTERNS_PART_1,
  ...PATTERNS_PART_2,
  ...PATTERNS_PART_3,
];

export const INTERVIEW_SIGNALS: InterviewSignal[] = [
  {
    signal: 'Отсортированный массив, поиск пары/тройки, палиндром, сжатие без доп. памяти',
    patternId: 'two-pointers',
    patternName: 'Два указателя',
    why: 'Монотонность позволяет отбрасывать варианты с двух концов за O(n) и O(1) памяти.',
    exampleProblem: 'Two Sum II, Контейнер с водой, Valid Palindrome',
  },
  {
    signal: 'Непрерывный подмассив / подстрока с ограничением (длина K, уникальность, ≤ K замен)',
    patternId: 'sliding-window',
    patternName: 'Плавающее окно',
    why: 'Правый край расширяет окно, левый сжимает при нарушении условия — каждый элемент трогаем ≤ 2 раза.',
    exampleProblem: 'Самая длинная подстрока без повторов, Max Consecutive Ones III',
  },
  {
    signal: 'Нужно найти пару в НЕотсортированном массиве, частоты, дубликаты, анаграммы',
    patternId: 'hash-table-pattern',
    patternName: 'Хэш-таблицы',
    why: 'Обмениваем O(n) памяти на O(1) поиск по ключу, убирая вложенный цикл.',
    exampleProblem: 'Two Sum, Группировка анаграмм, Subarray Sum Equals K',
  },
  {
    signal: 'Отрезки [start, end], расписание встреч, гости в отеле, пересечение интервалов',
    patternId: 'intervals-sweep',
    patternName: 'Точки и отрезки (Сканирующая прямая)',
    why: 'Сортировка по началу (слияние) или события (+1 / -1) решают задачу за O(n log n).',
    exampleProblem: 'Merge Intervals, Meeting Rooms II, Гости в отеле (Яндекс)',
  },
  {
    signal: 'Отсортированный массив за O(log n) ИЛИ «найдите мин. скорость/размер, чтобы успеть»',
    patternId: 'binary-search',
    patternName: 'Бинарный поиск',
    why: 'Любую монотонную функцию [false...false, true...true] можно разрезать пополам за log₂(N).',
    exampleProblem: 'Lower Bound, Коко ест бананы, Поиск в сдвинутом массиве',
  },
  {
    signal: 'Вложенные скобки/теги ИЛИ «найдите ближайший больший/меньший элемент справа/слева»',
    patternId: 'stack-pattern',
    patternName: 'Стек / Монотонный стек',
    why: 'LIFO идеально отслеживает вложенность и «зал ожидания» для монотонного стека за O(n).',
    exampleProblem: 'Valid Parentheses, Ежедневные температуры, Гистограмма',
  },
  {
    signal: 'Много запросов суммы на отрезках ИЛИ сумма подмассива равна K с отрицательными числами',
    patternId: 'prefix-sum',
    patternName: 'Префиксный массив',
    why: 'Превращает сумму отрезка [L..R] в одно вычитание pref[R+1] - pref[L] за O(1).',
    exampleProblem: 'Range Sum Query, Subarray Sum Equals K',
  },
  {
    signal: 'Дан ListNode head: разворот, цикл, середина, удаление с конца за O(1) памяти',
    patternId: 'linked-list-pattern',
    patternName: 'Односвязный список',
    why: 'Dummy-узел + Заяц/Черепаха (fast/slow) решают 90% задач на списки без доп. памяти.',
    exampleProblem: 'Reverse Linked List, Linked List Cycle, Merge Two Sorted Lists',
  },
  {
    signal: '«Сгенерируйте ВСЕ комбинации / подмножества / перестановки» и маленькое N (≤ 20)',
    patternId: 'backtracking',
    patternName: 'Перебор комбинаций (Backtracking)',
    why: 'Рекурсивный обход дерева решений с откатом (Choose → Explore → Unchoose).',
    exampleProblem: 'Subsets, Permutations, Generate Parentheses',
  },
  {
    signal: 'Иерархия TreeNode: глубина, пути, симметрия, обход по уровням, BST',
    patternId: 'trees-pattern',
    patternName: 'Деревья (DFS / BFS)',
    why: 'Рекурсия собирает ответы снизу вверх (DFS), а Queue обходит дерево по этажам (BFS).',
    exampleProblem: 'Max Depth, Level Order Traversal, Validate BST',
  },
  {
    signal: 'Карта/сетка 2D, дороги, лабиринт, зависимости курсов, компоненты связности',
    patternId: 'graphs-pattern',
    patternName: 'Графы (BFS / DFS / Топсорт)',
    why: 'BFS находит кратчайший путь, DFS — связность, алгоритм Кана — порядок зависимостей.',
    exampleProblem: 'Количество островов, Course Schedule, Кратчайший путь в лабиринте',
  },
  {
    signal: '«Количество способов», «мин/макс стоимость», перекрывающиеся подзадачи, жадный ломается',
    patternId: 'dynamic-programming',
    patternName: 'Динамическое программирование',
    why: 'Запоминаем ответы для меньших состояний в таблице dp[], убирая экспоненту 2^n.',
    exampleProblem: 'Ограбление домов, Coin Change, Climbing Stairs, Рюкзак',
  },
];

