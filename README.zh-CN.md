# Chinese Solar Calendar

[**Try Qilin Quest**](https://qilinquest.com/) · [Interactive Demo](https://th0t3p.github.io/chinese-solar-calendar/) · [English](README.md) · [MIT](LICENSE)

![Chinese Solar Calendar interactive demo](assets/demo-preview.png)

零运行时依赖的 TypeScript 历法库，可计算二十四节气、年月日干支、生肖，以及六个可见干支字的五行占比。想互动学习八字、易经和中国传统文化，可以试试 [Qilin Quest](https://qilinquest.com/)。

```ts
import { getGanZhi, getSolarTerm, getZodiac, getFiveElementsProfile } from './dist/index.js';
const date = '2024-02-04T17:00:00+08:00';
console.log(getGanZhi(date));
console.log(getSolarTerm(date), getZodiac(date));
console.log(getFiveElementsProfile(date));
```

| API | 结果 |
| --- | --- |
| `getYearSolarTerms(year)` | 全年 24 个节气的中英文名、黄经、UTC 交节时刻和节令分类 |
| `getSolarTerm(date, options?)` | 当前节气、下个节气、已过及剩余毫秒数 |
| `getGanZhi(date, options?)` | 立春年及年月日三柱，每字附拼音、英文、阴阳和五行 |
| `getZodiac(date, options?)` | 按立春换年的生肖及对应地支 |
| `getFiveElementsProfile(date, options?)` | 五行计数、比例、百分比和并列最多的元素 |
| `STEMS`, `BRANCHES`, `SOLAR_TERMS`, `FIVE_ELEMENTS` | 中英文词汇表 |

## 日期规则

支持公历 1900-01-01 至 2100-12-31。`Date` 或带 `Z`、明确偏移的 ISO 时间戳表示一个确定时刻。不接受没有时区的日期时间。

只输入 `YYYY-MM-DD` 时，按所选民用时区的当天中午处理，默认固定 UTC+8；生日没有提供时间时，无法据此判断出生当刻位于交节前还是交节后。`offsetMinutes` 可指定 -840 至 +840 的整数偏移，不自动推断夏令时、历史时区或真太阳时。

年柱和生肖在立春换年，月柱在十二节交节时换月，日柱在民用午夜换日。这里不采用子初 23 点换日，也不计算时柱。拼音用不带声调的 ASCII 转写。

五行分布只对三柱的六个可见干支字等权计数，地支取本气五行，不计藏干、时柱或季节旺衰。缺某种元素不代表个人有缺陷；占比是文化符号统计，不是性格或命运判断。

## 算法与精度

使用 VSOP87D 地球轨道系数、FK5 修正、周年光行差和 IAU 1980 章动，求太阳视黄经穿过指定角度的时刻。TT 与民用时间之间使用 Espenak/Meeus 的 TT-UT1 多项式近似换算。

求根到毫秒不代表天文结果准确到毫秒。测试对照香港天文台 2024 年历的节气分钟值，并与独立的 astronomy-engine 开发依赖比较。未来地球自转和闰秒尚不确定，不能承诺到 2100 年每个 UTC 时刻都有绝对一分钟误差保证。

参考资料：[香港天文台节气说明](https://www.hko.gov.hk/en/gts/time/24solarterms.htm)、[2024 年历](https://www.hko.gov.hk/en/gts/astron2024/files/HKO_almanac_2024.pdf)、[NASA ΔT 多项式](https://eclipse.gsfc.nasa.gov/SEcat5/deltatpoly.html)。

## 本地验证

```sh
npm ci
npm run typecheck
npm test
npm run validate:astronomy
npm run preview
```

`npm run build` 输出 ESM 和 TypeScript 声明。运行时无依赖；TypeScript 和独立天文比对库仅供开发使用。比对报告写入本包上一级目录。第三方数据采用 MIT 授权，完整声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

本包不包含 Qilin Quest 的课程、题库、付费逻辑、后端配置或 App 私有代码。项目采用 MIT 授权。

互动页采用固定 UTC+8 民用时间，可编辑日期和时间，或使用立春前后与 Today 快捷选项。日期在浏览器本地计算，不发送到服务器。`npm run preview` 使用固定 8789 端口，30 分钟无 HTTP 请求后退出。UI 测试首次运行前执行 `npx playwright install chromium`；也可用 `PLAYWRIGHT_EXECUTABLE_PATH` 指定本机 Chrome。GitHub Pages 使用 main 分支的 docs 目录。
