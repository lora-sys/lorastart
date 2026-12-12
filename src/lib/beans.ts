export type Roast = "浅烘" | "中烘" | "深烘";

export type Bean = {
  id: string;
  name: string;
  origin: string;
  roast: Roast;
  price: number;
  notes: string;
};

export const roasts: Roast[] = ["浅烘", "中烘", "深烘"];

export const beans: Bean[] = [
  {
    id: "yirgacheffe",
    name: "耶加雪菲",
    origin: "埃塞俄比亚 耶加雪菲",
    roast: "浅烘",
    price: 68,
    notes: "茉莉、佛手柑、蜂蜜",
  },
  {
    id: "mandheling",
    name: "曼特宁",
    origin: "印度尼西亚 苏门答腊",
    roast: "深烘",
    price: 95,
    notes: "雪松、黑巧、草本",
  },
  {
    id: "geisha",
    name: "瑰夏",
    origin: "巴拿马 波奎特",
    roast: "浅烘",
    price: 128,
    notes: "白花、桃、乌龙茶",
  },
];

export function findBean(id: string) {
  return beans.find((bean) => bean.id === id);
}
