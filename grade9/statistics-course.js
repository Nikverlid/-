'use strict';
const course = [{"g":1,"id":"данные","t":"Данные в таблицах и на диаграммах","d":"Начни с настоящих данных об орбитах планет. Переводи таблицу в диаграмму и замечай, как ось меняет впечатление.","lab":"Планетарий","brief":"Сравни Марс и Землю в таблице и на диаграмме. Переключи шкалу: какие данные остались прежними, даже если впечатление от графика изменилось?","body":["Таблица отвечает на вопрос «сколько точно?», столбчатая диаграмма — «как сильно различаются категории?». Линия подходит, когда порядок имеет смысл: например, температура по дням. Соединять линией произвольно отсортированные категории обычно незачем.","У графика проверь подписи, единицы и начало шкалы. Если две длины столбиков сравнивают как величины, базовая линия должна быть нулевой; иначе даже умеренная разница может выглядеть огромной.","Наблюдение не равно объяснению. Из диаграммы орбит видно, что год на Марсе длиннее, но для объяснения нужны сведения о движении планет. Числа в планетарии округлены до земных суток."],"example":"Марсианский год 687 суток, земной 365. Разница — 687−365 = 322 суток. Отношение 687/365 ≈ 1,88. Это две разные характеристики одного сравнения.","quiz":[["На сколько суток орбитальный период Марса больше земного?","322","Вычитаем периоды в одинаковых единицах: 687 − 365 = 322."],["Есть измерения температуры по порядку дней. Что удобнее для чтения динамики?",["Линейный график","Круговая диаграмма долей","Формула факториала"],"Линия показывает порядок и изменение величины между днями."]]},{"g":1,"id":"выборка","t":"Среднее, медиана и разброс","d":"Одна и та же «типичная величина» может скрывать очень разный набор данных.","lab":"Редактор выборки","brief":"Передвинь самое большое наблюдение. Отследи, какие показатели меняются сразу, а какие остаются на месте.","body":["Среднее арифметическое равно сумме данных, делённой на их количество. Медиана находится после сортировки: это центральное число, а при чётном количестве — полусумма двух центральных чисел.","Размах равен разности максимума и минимума. Дисперсия набора — средний квадрат отклонения от среднего. Стандартное отклонение — корень из дисперсии; оно измеряется в тех же единицах, что данные.","Выброс может сильно поднять среднее, но почти не изменить медиану. Прежде чем удалять выброс, выясни, ошибка это или настоящее редкое наблюдение. Рассматривай и число, и исходные данные."],"example":"В выборке 2, 4, 4, 10 среднее — 5, медиана — 4, размах — 8. Если заменить 10 на 30, среднее станет 10, медиана останется 4, размах станет 28.","quiz":[["Найди медиану чисел 3, 10, 4, 6, 8, 2.","5","Упорядочим: 2, 3, 4, 6, 8, 10. Медиана равна (4+6)/2."],["Какова дисперсия набора 0, 0, 2, 2?","1","Среднее равно 1, а квадрат каждого отклонения равен 1."]]},{"g":2,"id":"перебор","t":"Правило умножения и перебор","d":"Легко увидеть пропущенные варианты, когда выборы разложены по строкам и столбцам.","lab":"Мастерская комплектов","brief":"Измени число вариантов двух предметов и собери один комплект кликом. Попробуй предсказать размер доски до подсчёта.","body":["При последовательном выборе построй таблицу, дерево или список. Один полный путь — один итоговый вариант. Если после каждого из a первых выборов есть ровно b вторых, всего a·b вариантов.","Если число продолжений неодинаково, считай каждую ветку отдельно. Например, если к одной куртке подходят две шапки, а к другой только одна, итог — 2 + 1, а не 2·2.","Для трёх шагов с одинаковым числом продолжений в соответствующих ветках правило даёт a·b·c. Условие «не повторять» меняет число вариантов на следующем шаге."],"example":"Выбираем одну из 3 папок, 2 наклеек и 4 закладок. Всего 3·2·4 = 24 комплекта. Если пары отдельных цветов запрещены, проверь ограничения перед умножением.","quiz":[["Из 4 футболок и 3 пар брюк берут по одной. Сколько комплектов?","12","Четыре независимых ряда по три варианта: 4·3 = 12."],["После первого выбора у трёх маршрутов есть соответственно 2, 4 и 1 продолжение. Сколько полных маршрутов?","7","У ветвей разное число вариантов, поэтому складываем 2+4+1."]]},{"g":2,"id":"перестановки","t":"Перестановки и факториал","d":"Разберись, почему переставлять те же объекты не означает получить тот же результат.","lab":"Орбитальная очередь","brief":"Собери порядок запуска аппаратов. При одинаковом наборе поменяй два местами: новый ли это порядок?","body":["Перестановка — способ расположить все n различных объектов. На первую позицию подходит n объектов, на вторую n−1, и так до одного оставшегося. Число перестановок равно n!.","Запись n! означает произведение целых чисел от 1 до n. Считают, что 0!=1: пустой список можно составить ровно одним способом. Не путай n! с n в степени n: в перестановке объект нельзя использовать повторно.","Если два объекта обязаны стоять рядом, их можно временно склеить в блок, посчитать перестановки блоков, а затем учесть порядок внутри блока."],"example":"Ставим 4 разные книги. Если А и Б должны стоять рядом, считаем блок [АБ] и две книги: 3!=6 порядков. Сам блок имеет два порядка, значит, итог — 12.","quiz":[["Сколько порядков у 5 разных книг?","120","5! = 5·4·3·2·1."],["В очереди четыре разных аппарата. Один конкретный должен быть самым первым. Сколько осталось вариантов очереди?","6","Оставшиеся три аппарата можно переставить 3! способами."]]},{"g":2,"id":"сочетания","t":"Сочетания и треугольник Паскаля","d":"Определи, когда порядок не важен, и найди ответ по соседним ячейкам.","lab":"Пульт Паскаля","brief":"Выбери ячейку, затем нажми на неё: увидишь два «родителя». Найди две зеркальные ячейки с одинаковым значением.","body":["Сочетание — выбор k объектов из n без учёта порядка. Сначала можно посчитать упорядоченные выборы, затем поделить на k!, потому что каждая группа встречается во всех своих перестановках.","Поэтому C(n,k) = n!/[k!(n−k)!]. Равенство C(n,k)=C(n,n−k) объясняется тем, что выбранная группа однозначно задаёт оставшуюся. Нулевой и полный выбор имеют по одному варианту.","К выбранной группе либо принадлежит выделенный объект, либо нет. Отсюда C(n,k)=C(n−1,k−1)+C(n−1,k). На этом построены внутренние клетки треугольника Паскаля."],"example":"Для выбора пары из шести вычисли 6·5=30 упорядоченных выборов, а затем раздели на два. Получится 15 пар. Для пары с различными должностями делить на два уже не надо.","quiz":[["Сколько пар дежурных без разных должностей можно выбрать из 6 человек?","15","Каждая пара учтена дважды среди 6·5 упорядоченных выборов."],["Посчитай C(7,3), если C(6,2)=15 и C(6,3)=20.","35","Два непересекающихся случая: выделенный объект взяли или не взяли, поэтому 15+20."]]},{"g":3,"id":"дерево","t":"Условная вероятность и дерево","d":"Проследи, как меняется вероятность второго шага после первого.","lab":"Два жетона","brief":"Поменяй состав коробки и включи возвращение первого жетона. Сравни четыре пути на дереве.","body":["Условная вероятность P(B∣A) — шанс B после того, как мы узнали, что A произошло. Пространство исходов сужается. Например, после одной вынутой карточки без возвращения меняется и состав, и размер стопки.","Вероятность полного пути равна произведению вероятностей его шагов: P(A∩B)=P(A)·P(B∣A). Когда нужно несколько взаимоисключающих путей, сложи их вероятности.","События независимы, если известность первого не меняет вероятность второго (при условии, что вероятность первого не нулевая). Независимость и несовместность — разное: при несовместности совместный исход невозможен."],"example":"Из 2 синих и 1 белого вынули два без возвращения. Для двух синих: (2/3)·(1/2)=1/3. При возвращении шанс был бы (2/3)²=4/9.","quiz":[["В коробке 4 синих и 2 белых. Какова вероятность двух белых без возвращения?","1/15","Путь ББ имеет вероятность (2/6)·(1/5)=1/15."],["После первой попытки условия второй остались прежними. Что следует из независимости?",["Знание исхода первой не меняет вероятность успеха второй","Обе попытки обязательно успешны","Вероятности надо складывать для пути «успех, успех»"],"Для последовательного пути перемножают вероятности."]]},{"g":3,"id":"геометрия","t":"Геометрическая вероятность","d":"Одно правило для отрезка, дуги и области на плоскости, но длина и площадь не взаимозаменяемы.","lab":"Картограф попаданий","brief":"Выбери отрезок, дугу или квадрат. Запусти серию попаданий. Сравни частоту с отношением длин или площадей.","body":["Геометрическая вероятность работает при равномерном выборе по нужной мере. На отрезке и дуге сравнивай длины. В плоской фигуре сравнивай площади. На окружности долю дуги можно заменить долей центрального угла.","Двукратное уменьшение стороны квадрата уменьшает его площадь вчетверо. Поэтому попадание в маленький подобный квадрат не имеет вероятность, равную отношению сторон.","Моделируя выбор точки в квадрате, выбирай обе координаты независимо и равномерно. Отдельная граница фигуры имеет нулевую площадь, поэтому включение её в цель не меняет расчёт."],"example":"Дуга 90° из полной окружности даёт 90/360=1/4 длины. Квадрат со стороной в половину исходной тоже даёт 1/4, но потому, что отношение сторон возводится в квадрат.","quiz":[["Размер стороны внутреннего квадрата равен трети стороны поля. Какова вероятность попадания в него?","1/9","Для плоской области сравниваем площади: (1/3)²."],["Точка равномерно лежит на дуге 120°. Благоприятная часть этой дуги занимает 30°. Какова вероятность?","1/4","Делить нужно на всю доступную дугу: 30/120."]]},{"g":4,"id":"первый","t":"Испытания до первого успеха","d":"Отличи «первый успех на третьем шаге» от «успех в числе трёх попыток».","lab":"Сигнал станции","brief":"Меняй вероятность принятия сигнала. Наблюдай, на каком номере приходит первый сигнал, и что означает «не пришёл за лимит».","body":["Пусть испытания независимы и в каждом шанс успеха равен p. Тогда шанс неудачи q=1−p. Первый успех на шаге k требует ровно k−1 неудач, а затем одного успеха: q^(k−1)·p.","Если наблюдение остановили после n попыток, часть серий не даст ни одного успеха. Эта вероятность q^n. Нельзя записывать такие серии как успех на n-м шаге или выбрасывать их при подсчёте частот.","«Хотя бы один успех к шагу n» — противоположность «n неудач подряд». Поэтому его вероятность 1−q^n. Здесь не требуется подсчитывать все позиции удачи отдельно."],"example":"При p=1/2 первый успех на третьей попытке имеет вероятность (1/2)³=1/8. Хотя бы один успех за те же три попытки — 7/8.","quiz":[["p=1/4. Найди вероятность первого успеха ровно на третьей попытке.","9/64","Требуется Н, Н, У: (3/4)²·(1/4)=9/64."],["p=1/5. Найди вероятность хотя бы одного успеха за 3 попытки.","0.488","Вычитаем шанс трёх неудач: 1−0,8³=0,488."]]},{"g":4,"id":"бернулли","t":"Схема Бернулли","d":"Сравни «ровно», «не менее» и «хотя бы один» на одном распределении.","lab":"Испытательный полигон","brief":"Выставь число испытаний, шанс успеха и нужное число успехов. Сравни расчётную диаграмму с результатом симуляции.","body":["Серия Бернулли состоит из n независимых испытаний с одинаковым шансом p для успеха. Результат каждого испытания удобно отмечать 1 или 0. Нас интересует суммарное число успехов X.","Любой конкретный порядок из k успехов и n−k неудач имеет вероятность p^k(1−p)^(n−k). Различных расстановок успехов C(n,k), поэтому вероятность ровно k — произведение этих выражений.","«Не меньше двух» означает сумму вероятностей для 2, 3, …, n. Для «хотя бы один» обычно быстрее вычесть вероятность нуля из 1. Если условия отдельных шагов меняются, схему Бернулли нельзя применять механически."],"example":"При четырёх бросках честной монеты два орла занимают C(4,2)=6 пар позиций. Каждый порядок даёт 1/16, поэтому получаем 6/16=3/8.","quiz":[["У честной монеты 4 броска. Какова вероятность ровно двух орлов?","3/8","Есть 6 подходящих порядков из 16 равновероятных."],["В двух опытах p=0,3. Чему равна вероятность двух неудач?","0.49","Независимые неудачи: (1−0,3)²=0,49."]]},{"g":5,"id":"распределение","t":"Случайная величина и распределение","d":"Отдели отдельные исходы опыта от их числового значения.","lab":"Кубики и суммы","brief":"Выбери сумму и найди все пары костей, которые в неё попадают. Сравни объём двух столбцов распределения.","body":["Случайная величина назначает каждому исходу число. Например, X — сумма на двух кубиках. Разные исходы могут иметь одинаковое значение X: (1,5), (2,4) и (3,3) дают одну и ту же сумму 6.","Таблица распределения содержит возможные значения X и вероятности каждого. Строки не говорят, какой будет следующий исход. Они говорят, как вероятность распределяется между числовыми значениями; её сумма равна 1.","В числовой записи «P(X≤4)» учитывай все значения по левую сторону границы включительно. У равномерных кубиков отдельные пары равновозможны, но их суммы — нет."],"example":"У двух кубиков сумму 7 дают шесть пар: (1,6), (2,5), …, (6,1). Поэтому P(X=7)=6/36. Сумму 12 даёт только (6,6), поэтому её шанс 1/36.","quiz":[["Сколько упорядоченных пар двух шестигранных костей дают сумму 8?","5","Это (2,6), (3,5), (4,4), (5,3), (6,2)."],["Какова сумма вероятностей всех возможных значений X?","1","Каждый результат опыта имеет ровно одно значение X."]]},{"g":5,"id":"ожидание","t":"Математическое ожидание и дисперсия","d":"У двух моделей может быть одинаковое среднее, но совсем разный разброс.","lab":"Лаборатория разброса","brief":"Выставь два значения и вероятности. Подбери две настройки с одним и тем же средним, но разной дисперсией.","body":["Математическое ожидание E(X) — сумма произведений каждого значения на его вероятность. Это теоретическое среднее, а не обязательно один из возможных исходов: средняя сумма 3,5 может получиться даже если 3,5 никогда не выпадает.","Дисперсия D(X) — математическое ожидание квадрата отклонения от E(X). Чем чаще появляются большие отклонения, тем больше разброс. Можно также вычислить E(X²)−E(X)².","У числа успехов в серии из n испытаний Бернулли E(X)=np, D(X)=np(1−p). При одинаковом n дисперсия максимальна при p=1/2. Константа не имеет разброса."],"example":"X принимает −1 с вероятностью 1/4 и 3 с вероятностью 3/4. E(X)=2. Дисперсия — (−1−2)²/4 + (3−2)²·3/4 = 3.","quiz":[["Найди E(X) для −1 с вероятностью 1/4 и 3 с вероятностью 3/4.","2","−1·1/4+3·3/4=2."],["Посчитай дисперсию числа успехов в 8 независимых испытаниях при p=1/2.","2","D(X)=np(1−p)=8·0,5·0,5=2."]]},{"g":5,"id":"частота","t":"Частота и закон больших чисел","d":"Проверь, почему закономерность больших серий ничего не обещает на следующем броске.","lab":"Дневник бросков","brief":"Запускай партии по 10 и 100 бросков; цветная линия покажет общую частоту. Сравни два независимых прогона и попробуй получить временное удаление от p.","body":["Частота события — доля успехов, полученная в конкретной серии. Вероятность — параметр модели. Они обычно не равны, особенно на коротком отрезке.","Закон больших чисел: при большом числе независимых одинаковых опытов становится всё менее вероятно, что частота заметно отличается от p. Это утверждение о вероятности отклонения, а не обещание, что график при каждом новом опыте движется строго к p.","По частотам оценивают неизвестные вероятности, например долю дефектов при проверке партий. Нужен продуманный отбор: большая, но смещённая выборка даст точную оценку не того, что хотели измерить."],"example":"В 160 опытах наблюдалось 44 успеха; частота 44/160=0,275. Нельзя без дополнительной информации объявить 0,275 точной вероятностью.","quiz":[["Из 160 опытов 44 успеха. Какова относительная частота?","0.275","44/160=0,275=27,5%."],["Честная монета дала пять решек подряд. Каков шанс орла в следующем независимом броске?","1/2","Предыдущие броски не меняют вероятность следующего."]]}];
const chapters=['Данные и статистика','Комбинаторика','Вероятность','Серии испытаний','Случайные величины'];
const main=document.getElementById('main'), dialog=document.getElementById('lab-dialog'), labContent=document.getElementById('lab-content'), labTitle=document.getElementById('lab-title');
const storage='school.vis9.chapters.2';
let progress={solved:{},labs:{},last:0};
try{const p=JSON.parse(localStorage.getItem(storage));if(p&&typeof p==='object'){progress.solved=p.solved&&typeof p.solved==='object'?p.solved:{};progress.labs=p.labs&&typeof p.labs==='object'?p.labs:{};if(Number.isInteger(p.last)&&p.last>=1&&p.last<=course.length)progress.last=p.last}}catch{}
function save(){try{localStorage.setItem(storage,JSON.stringify(progress))}catch{}}
function complete(j){return Boolean(progress.solved[j+':0']&&progress.solved[j+':1']);}
function el(tag,txt,c){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(c)e.className=c;return e;}
function btn(text,fn,c){const b=el('button',text,c);b.type='button';b.onclick=fn;return b;}
function link(text,href,c){const a=el('a',text,c);a.href=href;return a;}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function via(s){location.hash=s;}
function art(j){
 const palettes=[['#dbead7','#427758','#83a57a','#214e39'],['#edebd2','#826742','#bf9b62','#55442b'],['#dfedec','#357778','#6ca49f','#214d58'],['#e3ead5','#64784b','#a1b364','#3e5532'],['#e9eee1','#456654','#88a38a','#234738']];
 const [bg,a,b,d]=palettes[course[j]?.g-1]??palettes[0];
 const rect=(x,y,w,h,fill,rx=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
 const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const label=(x,y,t,f=d)=>`<text x="${x}" y="${y}" font-family="system-ui" font-weight="800" text-anchor="middle" fill="${f}">${t}</text>`;
 const path=(p,c,w=3)=>`<path d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 let sketch;
 if(j===0)sketch=[38,71,102,134].map((r,i)=>`<ellipse cx="176" cy="69" rx="${r}" ry="${r*.38}" fill="none" stroke="${b}" stroke-width="1.7"/>`+dot(176+r*.8,69-r*.23,5+i,a)).join('')+dot(176,69,14,'#e3aa59');
 else if(j===1)sketch=[46,78,101,123,167,241,281].map((x,i)=>dot(x,73,i===6?8:6,i===6?'#ad713f':a)).join('')+path('M28 73H309 M123 42V108',d,1)+label(123,36,'медиана');
 else if(j===2)sketch=Array.from({length:12},(_,i)=>rect(93+i%4*51,20+Math.floor(i/4)*34,41,26,i===6?a:b,6)).join('')+label(191,72,'×','#fff');
 else if(j===3)sketch=[0,1,2,3].map((i)=>rect(82+i*48,37,39,58,i%2?a:b,8)+label(101+i*48,73,String(4-i),'#fff')).join('')+path('M114 25Q171 0 229 25',d,2);
 else if(j===4)sketch=Array.from({length:5},(_,r)=>Array.from({length:r+1},(_,k)=>rect(160-r*16+k*32,10+r*23,26,19,r===4&&k===2?a:b,4)+label(173-r*16+k*32,25+r*23,choose(r,k),'#fff')).join('')).join('');
 else if(j===5)sketch=path('M62 65L160 35M62 65L160 100M160 35L275 16M160 35L275 47M160 100L275 82M160 100L275 116',a)+[[62,65],[160,35],[160,100],[275,16],[275,47],[275,82],[275,116]].map(([x,y],i)=>dot(x,y,7,i%2?d:b)).join('');
 else if(j===6)sketch=rect(111,13,137,109,'#f9fcf6',9)+rect(151,42,60,54,b)+Array.from({length:23},(_,i)=>dot(117+(i*29)%124,19+(i*31)%98,2.4,i%3===0?d:a)).join('');
 else if(j===7)sketch=path('M69 88H290M182 88Q197 51 215 88M161 88Q196 21 233 88M138 88Q197 -9 257 88',a,2.4)+dot(197,89,6,d)+rect(187,90,19,23,d);
 else if(j===8)sketch=[16,35,73,93,65,41,15].map((v,i)=>rect(57+i*36,112-v,27,v,i===3?a:b)).join('')+path('M42 114H323',d,1);
 else if(j===9)sketch=[[124,32],[198,52]].map(([x,y],i)=>rect(x,y,53,53,i?a:b,9)+[[10,11],[26,27],[42,43],...(i?[[42,11],[10,43]]:[])].map(([u,v])=>dot(x+u,y+v,4,'#fff')).join('')).join('');
 else if(j===10)sketch=path('M64 100H298M179 22V109',d,2)+[78,131,227,280].map((x,i)=>dot(x,100,i%2===0?6:9,i%2===0?b:a)).join('')+label(179,43,'E(X)');
 else sketch=path('M33 105H324M32 65H324',b,2)+path('M34 22L57 91L82 44L108 84L133 56L156 72L181 59L207 66L234 63L258 67L286 65L322 65',a,3)+dot(322,65,5,d);
 return `<svg viewBox="0 0 360 135" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${rect(0,0,360,135,bg,0)}<path d="M0 120Q105 80 192 127T360 107V135H0Z" fill="#ffffff38"/>${Array.from({length:36},(_,k)=>dot(16+(k*37)%329,9+(k*23)%120,1.3,'#ffffff8e')).join('')}${sketch}</svg>`;
}
const choose=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r);};
const fmt=(x,n=3)=>Number(x.toFixed(n)).toLocaleString('ru-RU',{useGrouping:false});
const pct=(x)=>fmt(x*100,1)+'%';
const approx=(s)=>{s=String(s).trim().replace(/\s/g,'').replace(',','.').replace('−','-');if(/^[-+]?\d+(?:\.\d+)?%$/.test(s))return Number(s.slice(0,-1))/100;if(/^[-+]?\d+\/\d+$/.test(s)){const [a,b]=s.split('/').map(Number);return b?a/b:NaN;}return /^[-+]?\d+(?:\.\d+)?$/.test(s)?Number(s):NaN;};
const program='https://edsoo.ru/wp-content/uploads/2025/06/05_frp_matematika-5-9-klassy_baza_17062025_itog-na-sajt.pdf#page=93';
function crumbs(ending){const p=el('div',null,'path');p.append(link('Школьный портал','../'),el('span','›'),link('9 класс','subjects.html'),el('span','›'),ending?link('Оглавление ВиС','#course'):el('span','Вероятность и статистика'));if(ending)p.append(el('span','›'),el('span',ending));return p;}
function renderHome(){
 document.title='Вероятность и статистика · Школьный портал';
 main.replaceChildren(crumbs());
 const hero=el('section',null,'hero'), intro=el('div'), cover=el('div');
 const h=el('h1','Вероятность и статистика');h.tabIndex=-1;
 const buttons=el('div',null,'row');buttons.append(link('К параграфам','#topics','btn primary'));
 if(progress.last)buttons.append(link('Продолжить §'+progress.last,'#lesson-'+progress.last,'btn'));
 const n=course.filter((_,i)=>complete(i)).length;
 intro.append(el('p','Математика · 9 класс','tag'),h,el('p','От чтения реальных данных до закономерностей в случайных опытах. В каждом параграфе есть объяснение, разобранный пример, своя интерактивная работа и задания для самопроверки.'),buttons,el('p','Параграфы: '+n+' из '+course.length+' · Прогресс хранится на этом устройстве.','meter'));cover.innerHTML=art(0);hero.append(intro,cover);main.append(hero);
 const list=el('section'),toolbar=el('div',null,'toolbar'), introH=el('h2','Оглавление');list.id='topics';introH.tabIndex=-1;
 const input=el('input');input.type='search';input.id='topic-search';input.placeholder='Например, медиана или Бернулли';const l=el('label','Найти параграф');l.htmlFor=input.id;
 const nav=el('div',null,'row');const status=el('p',null,'muted'), out=el('div');
 status.setAttribute('role','status');
 function filter(){const q=input.value.toLowerCase().replace(/ё/g,'е').trim();let count=0;out.replaceChildren();
 chapters.forEach((c,i)=>{const a=course.map((p,j)=>[p,j]).filter(([p])=>p.g===i+1&&[p.t,p.d,p.body.join(' '),p.lab].join(' ').toLowerCase().replace(/ё/g,'е').includes(q));if(!a.length)return;count+=a.length;
 const sect=el('section',null,'chapter');sect.id='section-'+(i+1);const head=el('div',null,'chapter-info');head.append(el('span',String(i+1).padStart(2,'0'),'num'),el('h2',c));const grid=el('div',null,'cards');
 a.forEach(([p,j])=>{const card=link('', '#lesson-'+(j+1),'card');card.innerHTML=art(j);const copy=el('div',null,'card-copy');const tag=el('div','§ '+(j+1)+' · Параграф','tag');if(complete(j)){tag.append(' ',el('span','Пройден','done'));}copy.append(tag,el('h3',p.t),el('p',p.d),el('span','Открыть параграф →','go'));card.append(copy);grid.append(card)});
 sect.append(head,grid);out.append(sect);
 });status.textContent=count===0?'Нет параграфов по этому запросу.':('Параграфов: '+count);}
 chapters.forEach((c,i)=>nav.append(link(c,'#section-'+(i+1),'btn'))); input.addEventListener('input',filter);
 toolbar.append(l,input,nav,status);list.append(introH,toolbar,out);main.append(list);filter();
}
function renderLesson(j,focus){
 const p=course[j];progress.last=j+1;save();document.title='§ '+(j+1)+'. '+p.t+' · Школьный портал';
 main.replaceChildren(crumbs('§ '+(j+1)));
 const layout=el('div',null,'layout'), aside=el('aside',null,'contents'), list=el('details'), summary=el('summary','Оглавление параграфов'), nav=el('nav');
 list.open=!(typeof matchMedia==='function'&&matchMedia('(max-width: 600px)').matches);nav.setAttribute('aria-label','Параграфы ВиС');
 course.forEach((q,i)=>{const a=link('§ '+(i+1)+'. '+q.t+(complete(i)?' ✓':''),'#lesson-'+(i+1));if(i===j)a.setAttribute('aria-current','page');nav.append(a);});list.append(summary,nav);aside.append(list);
 const article=el('article',null,'paper'), cover=el('div',null,'lesson-cover'), heading=el('div'), ill=el('div');ill.innerHTML=art(j);
 const h=el('h1',p.t);h.tabIndex=-1;heading.append(el('p',chapters[p.g-1]+' · § '+(j+1),'tag'),h,el('p',p.d,'muted'));cover.append(heading,ill);
 const copy=el('div',null,'lesson-copy');copy.append(el('h2','Разбираем тему'));p.body.forEach(x=>copy.append(el('p',x)));
 if(j===0)copy.append(link('Источник данных об орбитах: NASA Space Place','https://spaceplace.nasa.gov/years-on-other-planets/en/','source'));
 const ex=el('section',null,'example');ex.append(el('h3','Разобранный пример'),el('p',p.example));
 const launch=btn('Открыть практикум →',()=>briefing(j),'primary');const mission=el('section',null,'mission');mission.append(el('p','Интерактивная работа','tag'),el('h2',p.lab),el('p',p.brief),launch);if(progress.labs[j])mission.append(el('span',' Практикум запускался','muted'));
 const test=el('section');const status=el('p',complete(j)?'✓ Параграф пройден':'Два задания с разбором.','meter');status.setAttribute('role','status');test.append(el('h2','Проверь себя'),status);
 p.quiz.forEach(([question,answer,why],k)=>{
  const form=el('form'), fs=el('fieldset',null,'quiz'), q=el('legend',(k+1)+'. '+question),fb=el('p',null,'feedback'),actions=el('div',null,'row');
  fs.append(q);fb.setAttribute('role','status');let read;
  if(Array.isArray(answer)){const order=(j+k)%answer.length;const variants=answer.map((_,i)=>(i+answer.length-order)%answer.length);let value=null;variants.forEach(i=>{const l=el('label'), r=el('input');r.type='radio';r.name='question-'+k;r.value=i;r.addEventListener('change',()=>value=i);l.append(r,document.createTextNode(answer[i]));fs.append(l)}); read=()=>value==null?null:value===0;}
  else {const input=el('input');input.type='text';input.autocomplete='off';input.inputMode=String(answer).includes('/')?'text':'decimal';input.placeholder='Число, дробь или %';input.setAttribute('aria-label','Ответ: '+question);fs.append(input);read=()=>{if(!input.value.trim())return null;const n=approx(input.value);return Number.isFinite(n)&&Math.abs(n-approx(answer))<.000051;};}
  const submit=btn('Проверить',null,'primary');submit.type='submit';const help=btn('Показать разбор',()=>{fb.className='feedback';fb.textContent='Разбор: '+why;});
  actions.append(submit,help);fs.append(actions,fb);form.append(fs);
  if(progress.solved[j+':'+k]){fb.textContent='✓ Уже решено. Можно повторить.';fb.classList.add('good');}
  form.onsubmit=e=>{e.preventDefault();const valid=read();fb.classList.toggle('good',valid===true);fb.textContent=valid==null?'Сначала дай ответ.':valid?'✓ Верно. '+why:'Пока не сходится. Проверь условие или открой разбор.';if(valid){progress.solved[j+':'+k]=true;save();if(complete(j)){status.textContent='✓ Параграф пройден';const active=nav.querySelector('[aria-current=page]');if(!active.textContent.endsWith(' ✓'))active.append(' ✓');}}};
  test.append(form);
 });
 const footer=el('nav',null,'row footnav');footer.setAttribute('aria-label','Переход между параграфами');footer.append(link(j?'← § '+j+'. '+course[j-1].t:'← Оглавление',j?'#lesson-'+j:'#course','btn'),link(j+1<course.length?'§ '+(j+2)+'. '+course[j+1].t+' →':'К оглавлению →',j+1<course.length?'#lesson-'+(j+2):'#course','btn primary'));
 copy.append(ex,mission,test,footer);article.append(cover,copy);layout.append(aside,article);main.append(layout);if(focus){window.scrollTo(0,0);h.focus({preventScroll:true});}
}
function route(focus){const hash=location.hash;const match=hash.match(/^#lesson-(\d+)$/);const j=match?Number(match[1])-1:-1; if(j>=0&&j<course.length){renderLesson(j,focus)}else{
 if(!main.querySelector('.hero'))renderHome();
 if(hash==='#lab'||hash==='#practice')via('lesson-9');
 else if(hash==='#topics'||/^#section-[1-5]$/.test(hash)){const target=document.getElementById(hash.slice(1));if(target){target.scrollIntoView({block:'start'});if(hash==='#topics'&&focus)target.querySelector('h2').focus({preventScroll:true});}}
 else if(focus){window.scrollTo(0,0);main.querySelector('h1').focus({preventScroll:true});}
 }
}
function briefing(j){const p=course[j];labTitle.textContent=p.lab;labContent.replaceChildren(el('p','Что исследуем','tag'),el('p',p.brief),el('p','Модель можно повторять сколько угодно. Она не меняет отметки и данные аккаунта.','muted'));
 labContent.append(btn('Начать практикум',()=>{
  try{const req=dialog.requestFullscreen?.();if(req)req.catch(()=>{});}catch{}
  mountLab(j);progress.labs[j]=true;save();
 },'primary'));if(!dialog.open)dialog.showModal();}
function closeLab(){if(document.fullscreenElement===dialog&&document.exitFullscreen){const p=document.exitFullscreen();p?.catch(()=>{});}if(dialog.open)dialog.close();}
document.getElementById('lab-close').onclick=closeLab;dialog.addEventListener('cancel',e=>{e.preventDefault();closeLab();});
window.addEventListener('hashchange',()=>{if(dialog.open)closeLab();route(true)});
document.getElementById('main').addEventListener('click',e=>{const skip=e.target.closest('a[href="#topics"]');if(skip&&location.hash==='#topics'){e.preventDefault();document.getElementById('topics')?.scrollIntoView()}});
window.addEventListener('DOMContentLoaded',()=>{const portal=window.SchoolPortal;if(portal&&portal.savedToken()){portal.request('profile').then(r=>{const u=r.user;if(!u?.role)return;portal.render(u);const base=new URL('../',location.href);document.getElementById('subjectMenu').querySelectorAll('a[href]').forEach(a=>{a.href=new URL(a.getAttribute('href'),base).href;});}).catch(()=>{});}});

const avg=a=>a.reduce((s,n)=>s+n,0)/a.length;
const vari=a=>{const m=avg(a);return avg(a.map(v=>(v-m)**2));};
const svg=(body,name,w=440,h=235)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(name)}">${body}</svg>`;
const text=(x,y,s,color='#264d3a')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-family="system-ui" font-size="12" font-weight="650">${esc(s)}</text>`;
const rect=(x,y,w,h,c,rx=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`;
const point=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
function chart(labels,actual,theory,highlight=-1){
 const n=labels.length, gap=360/n,max=Math.max(.015,...actual,...(theory||[])), x=i=>48+gap*i+gap/2,y=v=>190-145*v/max;
 let rows=[0,.25,.5,.75,1].map(t=>`<path d="M43 ${y(max*t)} H417" stroke="#cfdfcc"/>`+text(22,y(max*t)+4,pct(max*t))).join('');
 for(let i=0;i<n;i++){rows+=rect(x(i)-gap*.31,y(actual[i]),gap*.62,190-y(actual[i]),i===highlight?'#276b48':'#82a78a',2)+text(x(i),211,labels[i]);if(theory)rows+=`<path d="M${x(i)-gap*.41} ${y(theory[i])} h${gap*.82}" stroke="#97551b" stroke-width="2.8"/>`;}
 return svg(rows,'Гистограмма; зелёное — столбцы, коричневая отметка — расчёт');
}
function table(headers,rows){const t=el('table'),head=el('thead'),r=el('tr'),b=el('tbody');headers.forEach(v=>{const c=el('th',v);c.scope='col';r.append(c);});head.append(r);rows.forEach(row=>{const r=el('tr');row.forEach((v,i)=>{const c=el(i===0?'th':'td',v);if(!i)c.scope='row';r.append(c)});b.append(r)});t.append(head,b);return t;}
function mountLab(j){
 const c=el('div',null,'lab-controls'), actions=el('div',null,'row'), view=el('div',null,'lab-view'), data=el('p',null,'feedback good'), p=course[j];
 data.setAttribute('role','status');
 labContent.replaceChildren(el('p',p.brief,'muted'),c,actions,data,view);
 function range(title,min,max,step,v,change){const label=el('label'),o=el('span'),i=el('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=v;const val=()=>Number(i.value);const sync=()=>{o.textContent=title+': '+fmt(val());};sync();label.append(o,i);c.append(label);i.addEventListener('input',()=>{sync();change();});return val;}
 function select(title,items,change){const label=el('label'),o=el('span',title+' '),i=el('select');items.forEach((v,k)=>{const e=el('option',v);e.value=k;i.append(e);});label.append(o,i);c.append(label);i.onchange=change;return ()=>Number(i.value);}
 function say(s){data.textContent=s;}
 function action(t,fn,primary){actions.append(btn(t,fn,primary?'primary':null));}
 function graph(s,n){view.innerHTML=s;if(n)view.append(el('p',n,'muted'));}
 function sortedTokens(values){const d=el('div',null,'chips');values.forEach(v=>d.append(el('span',v,'chip')));return d;}
 if(j===0){
   const names=['Меркурий','Венера','Земля','Марс'],v=[88,225,365,687];const kind=select('Вид',['Столбцы от нуля','Таблица','Увеличенный фрагмент (точки)'],draw), pair=select('Сравнить с Землёй',['Меркурий','Венера','Земля','Марс'],draw);
   function draw(){const k=kind(),q=pair();say(names[q]+': '+v[q]+' суток; разница с Землёй: '+(v[q]-365)+' суток.');if(k===1){view.replaceChildren(table(['Планета','Период (сутки)'],names.map((p,i)=>[p,v[i]])));return;}
    const f=k===2?80:0;const top=700,y=d=>181-(d-f)*143/(top-f);
    const ticks=k===2?[80,200,350,500,700]:[0,175,350,525,700];let b=ticks.map(t=>`<path d="M45 ${y(t)} H422" stroke="#cadaca"/>`+text(24,y(t)+4,t)).join('');
    v.forEach((t,i)=>{const x=85+96*i, color=i===q?'#276b48':'#83a98b';b+=(k===2?point(x,y(t),7,color):rect(x-25,y(t),50,181-y(t),color))+text(x,205,names[i])+text(x,y(t)-8,t);});
    graph(svg(b,'Орбитальный период четырёх планет в земных сутках'),k===2?'Шкала начинается с 80. Для этого фрагмента используем точки, а не столбцы.':'Столбцы начинаются от нуля. Данные округлены.');}
    draw();
 }else if(j===1){
   const m=range('Последнее наблюдение',9,35,1,10,draw),base=[2,4,4,6,9];
   function draw(){const xs=[...base,m()].sort((a,b)=>a-b),mid=(xs[2]+xs[3])/2,mean=avg(xs),x=v=>29+v*10.4;
    say('Среднее: '+fmt(mean,2)+' · Медиана: '+mid+' · Размах: '+(xs[5]-xs[0])+' · Дисперсия: '+fmt(vari(xs),2)+' · σ: '+fmt(Math.sqrt(vari(xs)),2));
    graph(svg(`<path d="M25 93H410" stroke="#527c5d" stroke-width="2"/>`+xs.map((v,i)=>point(x(v),85-(i%3)*15,6,i===5?'#a5632c':'#307856')).join('')+`<path d="M${x(mid)} 93v32 M${x(mean)} 93v63" stroke="#2a674c" stroke-dasharray="3 3"/>`+text(x(mid),138,'медиана')+text(x(mean),171,'среднее')+[0,5,10,15,20,25,30,35].map(v=>text(x(v),111,v)).join(''),'Точки выборки на оси и положение среднего и медианы',440,190));view.prepend(sortedTokens(xs));}
    draw();
 }else if(j===2){
   const a=range('Футболки',1,5,1,3,draw),b=range('Брюки',1,5,1,4,draw);
   function draw(){const g=el('div',null,'lab-grid');g.style.setProperty('--n',b());let selected=null,buttons=[];
    for(let i=1;i<=a();i++)for(let k=1;k<=b();k++){
       const code=i+' · '+k;const z=btn(code,()=>{if(selected)selected.setAttribute('aria-pressed','false');selected=z;z.setAttribute('aria-pressed','true');say('Выбран комплект: футболка '+i+' + брюки '+k+'. Всего '+a()+'·'+b()+' = '+(a()*b())+'.');},'active');z.setAttribute('aria-pressed','false');z.setAttribute('aria-label','Футболка '+i+', брюки '+k);g.append(z);buttons.push(z);
    }view.replaceChildren(g,el('p','Строки — разные футболки, столбцы — разные брюки.','muted'));say(a()+' строк × '+b()+' столбцов = '+a()*b()+' вариантов.');}
   draw();
 }else if(j===3){
   const n=range('Аппараты',3,6,1,4,reset), names=['А','Б','В','Г','Д','Е'];let used=[],seen=new Set;
   function reset(){used=[];seen=new Set;draw();}
   function draw(){const row=el('div',null,'row');names.slice(0,n()).forEach(name=>{const b=btn(name,()=>{used.push(name);if(used.length===n())seen.add(used.join(''));draw();});b.disabled=used.includes(name);b.setAttribute('aria-label','Добавить аппарат '+name);row.append(b);});
   const total=names.slice(0,n()).reduce((a,_,i)=>a*(i+1),1);say('Собрано разных очередей: '+seen.size+' из '+total+'. Свободных аппаратов: '+(n()-used.length)+'.');
   const line=el('div',null,'chips');for(let i=0;i<n();i++)line.append(el('span',used[i]||'—','chip'));view.replaceChildren(line,row,el('p','Меняй порядок, не добавляя один аппарат дважды. Повтор очереди не увеличивает счётчик.','muted'));}
   action('Новая очередь',()=>{used=[];draw()},true);action('Снять последний',()=>{used.pop();draw()});reset();
 }else if(j===4){
   let n=4,k=2;const max=range('Последняя строка',4,8,1,6,draw);
   function draw(){n=Math.min(n,max());k=Math.min(k,n);const g=el('div',null,'pas');
    for(let r=0;r<=max();r++){const row=el('div',null,'row');for(let q=0;q<=r;q++){const is= r===n && q===k, parent=r===n-1&&(q===k||q===k-1)&&k>0&&k<n;const b=btn(String(choose(r,q)),()=>{n=r;k=q;draw();view.querySelector('button[aria-pressed=true]')?.focus();},is?'primary':parent?'chip':null);b.setAttribute('aria-pressed',String(is));b.setAttribute('aria-label','Строка '+r+', позиция '+q+': '+choose(r,q));row.append(b);}g.append(row);}
    view.replaceChildren(g,el('p','Тёмная ячейка — выбранная. Светло-зелёные — соседние сверху.','muted'));say('C('+n+','+k+') = '+choose(n,k)+(k>0&&k<n?' = '+choose(n-1,k-1)+' + '+choose(n-1,k)+'.':' — край строки.'));}
   draw();
 }else if(j===5){
   const blue=range('Синие',1,6,1,2,draw),white=range('Белые',1,6,1,1,draw),r=select('После первого выбора',['Без возвращения','С возвращением'],draw);
   function draw(){const a=blue(),b=white(),k=r(),t=a+b,p=a/t,q=b/t,u=(a-1+k)/(t-1+k),v=(b-1+k)/(t-1+k);
   const p2=p*u, pBW=p*(1-u),pWB=q*(1-v),pWW=q*v;
   const body=`<path d="M46 110L184 61M46 110L184 166M184 61L362 32M184 61L362 88M184 166L362 136M184 166L362 194" fill="none" stroke="#86a787" stroke-width="2"/>`+[[46,110],[184,61],[184,166],[362,32],[362,88],[362,136],[362,194]].map(([x,y],i)=>point(x,y,6,i===1||i===3||i===5?'#36708d':'#4c845e')).join('')+text(120,72,pct(p))+text(120,161,pct(q))+text(282,38,pct(u))+text(282,79,pct(1-u))+text(283,139,pct(1-v))+text(278,198,pct(v))+text(399,36,'СС')+text(399,92,'СБ')+text(399,140,'БС')+text(399,198,'ББ');
   graph(svg(body,'Дерево вероятностей двух извлечений'), 'С — синий, Б — белый. Подпись на ребре — вероятность шага при уже пройденном пути.');
   view.append(table(['Путь','Вероятность'],[['СС',pct(p2)],['СБ',pct(pBW)],['БС',pct(pWB)],['ББ',pct(pWW)]]));say('Два синих: '+pct(p)+' × '+pct(u)+' ≈ '+pct(p2)+'.');}
   draw();
 }else if(j===6){
   let n=0,hits=0,ps=[];const m=select('Где бросаем',['В квадрате','На отрезке','На окружности'],reset),r=range('Доля стороны / длины, %',10,90,5,50,reset);
   function reset(){n=0;hits=0;ps=[];draw();}
   function toss(count){for(let i=0;i<count;i++){const a=Math.random(),b=Math.random(),d=r()/100, k=m();const hit=k===0?Math.abs(a-.5)<=d/2&&Math.abs(b-.5)<=d/2:a<=d; n++;hits+=Number(hit);ps.push([a,b,hit]);}ps=ps.slice(-180);draw();}
   function draw(){const k=m(),d=r()/100, col='#a1c196';let b;
     if(!k){b=rect(130,20,180,180,'#fff')+rect(220-90*d,110-90*d,180*d,180*d,col,0)+ps.map(([x,y,h])=>point(130+180*x,20+180*y,2.4,h?'#246849':'#987150')).join('');}
     else if(k===1){b=`<path d="M39 105H401" stroke="#779e89" stroke-width="5"/><path d="M39 105h${362*d}" stroke="#346949" stroke-width="8"/>`+ps.map(([x,_,h],i)=>point(39+362*x,103+(i%13-6)*3,2.5,h?'#246849':'#987150')).join('');}
     else {const t=d*2*Math.PI,X=220+85*Math.cos(t),Y=110+85*Math.sin(t);b=`<circle cx="220" cy="110" r="85" fill="none" stroke="#b6cfb2" stroke-width="5"/><path d="M305 110A85 85 0 ${d>.5?1:0} 1 ${X} ${Y}" fill="none" stroke="#346949" stroke-width="8"/>`+ps.map(([x,_,h],i)=>point(220+(78+i%9)*Math.cos(x*2*Math.PI),110+(78+i%9)*Math.sin(x*2*Math.PI),2.5,h?'#246849':'#987150')).join('');}
     graph(svg(b,'Поле равномерной выборки и отметки попаданий'),k?'Вероятность — доля длины.':'Вероятность — доля площади: квадрат доли стороны.');say('Попаданий: '+hits+' из '+n+' · Частота: '+(n?pct(hits/n):'—')+' · Расчёт: '+pct(k?d:d*d)+'.');}
   action('Бросить 1',()=>toss(1),true);action('Бросить 100',()=>toss(100));action('Сбросить',reset);reset();
 }else if(j===7||j===8){
   let hist=[],s=0,last=[];const first=j===7;
   const n=range(first?'Лимит испытаний':'Испытаний в серии',2,12,1,first?6:4,()=>{reset();}),p=range('Успех, %',5,95,5,50,()=>{reset();}), target=range(first?'Номер интересующей попытки':'Интересующее число успехов',first?1:0,12,1,first?3:2,()=>draw());
   function reset(){hist=Array(n()+1).fill(0);s=0;last=[];draw();}
   function run(reps){for(let j=0;j<reps;j++){let count=0,x=[];for(let i=0;i<n();i++){const ok=Math.random()<p()/100;x.push(ok?'У':'Н');count+=ok;if(first&&ok)break;}const idx=first?(count?x.length-1:n()):count;hist[idx]++;s++;last=x;}draw();}
   function draw(){const a=n(),q=p()/100, i=Math.min(a,target()),idx=first?i-1:i;
       const t=Array.from({length:a+1},(_,x)=>first?(x===a?(1-q)**a:q*(1-q)**x):choose(a,x)*q**x*(1-q)**(a-x));
       const names=t.map((_,x)=>first?(x===a?'нет':String(x+1)):String(x));
       graph(chart(names,hist.map(x=>s?x/s:0),t,idx), 'Зелёные столбцы — частоты, коричневые отметки — расчёт. Последняя серия: '+(last.join(' · ')||'ещё не запущена')+'.');
       say('Выбранное событие '+names[idx]+': '+(s?pct(hist[idx]/s):'—')+' по '+s+' сериям · По формуле '+pct(t[idx])+'.'+(!first?' E(X) = '+fmt(a*q)+', D(X) = '+fmt(a*q*(1-q))+'.':'')+(target()>a?' Выбрана крайняя доступная отметка.':''));
   }
   action('Одна серия',()=>run(1),true);action('100 серий',()=>run(100));action('Сбросить',reset);reset();
 }else if(j===9){
   const t=range('Выбранная сумма',2,12,1,7,draw);
   function draw(){const g=el('div',null,'lab-grid');g.style.setProperty('--n',6);const sums=Array.from({length:11},()=>0);
   for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const s=a+b;sums[s-2]++;const x=btn(a+' + '+b,()=>{say(a+' + '+b+' = '+s+'. Таких пар: '+sums[s-2]+' из 36.');},s===t()?'primary':null);g.append(x);}
   graph(chart(sums.map((_,i)=>i+2),sums.map(x=>x/36),null,t()-2));view.prepend(g);say('Сумму '+t()+' дают '+sums[t()-2]+' пар из 36. Вероятность: '+pct(sums[t()-2]/36)+'.');}
   draw();
 }else if(j===10){
   const a=range('Первое значение',-8,8,1,-1,draw),b=range('Второе значение',-8,8,1,3,draw),p=range('Шанс первого, %',0,100,5,25,draw);
   function draw(){const q=p()/100,v=a()*q+b()*(1-q),sd=q*(a()-v)**2+(1-q)*(b()-v)**2;
   graph(a()===b()?chart([a()],[1],null,0):chart([a(),b()],[q,1-q],null));say('E(X) = '+fmt(v)+' · D(X) = '+fmt(sd)+' · σ = '+fmt(Math.sqrt(sd))+'.'+(a()===b()?' Значения совпали: величина теперь постоянна.':''));}
   draw();
 }else{
   let n=0,hits=0,series=[];const prob=range('Вероятность успеха, %',5,95,5,50,reset);
   function reset(){n=0;hits=0;series=[[0,0]];draw();}
   function run(m){const p=prob()/100;for(let q=0;q<m;q++){n++;hits+=Number(Math.random()<p);if(n<110||n%10===0||q===m-1)series.push([n,hits/n]);}if(series.length>500)series=series.filter((_,i)=>i===0||i%2===1||i===series.length-1);draw();}
   function draw(){const p=prob()/100,x=v=>45+365*v/(n||1), y=v=>195-154*v; const path=series.filter(v=>v[0]>0).map(([a,b])=>x(a)+','+y(b)).join(' ');
    const g=[0,.25,.5,.75,1].map(v=>`<path d="M45 ${y(v)} H415" stroke="#cadac8"/>`+text(22,y(v)+4,pct(v))).join('')+`<path d="M45 ${y(p)} H415" stroke="#9b5b28" stroke-width="2" stroke-dasharray="6 4"/><polyline points="${path}" fill="none" stroke="#26704b" stroke-width="2.7"/>`+text(45,218,'0')+text(408,218,n+' опытов');
    graph(svg(g,'Зелёный график накопленной частоты и пунктир теоретической вероятности'));
    say('Успехов '+hits+' из '+n+' · Частота: '+(n?pct(hits/n):'—')+' · p: '+pct(p)+'.');
   }
   action('10 опытов',()=>run(10),true);action('100 опытов',()=>run(100));action('1000 опытов',()=>run(1000));action('Сбросить',reset);reset();
 }
}
route(false);
