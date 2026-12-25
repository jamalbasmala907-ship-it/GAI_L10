const DISHES = {
  "1": {
    dish: "פסטה פסטו בזיליקום",
    nuts: true,
    answer: "שלום מהמטבח! פסטה פסטו בזיליקום כן מכילה אגוזים (צנוברים ואגוזי מלך).",
  },
  "2": {
    dish: "שקשוקה ביתית",
    nuts: false,
    answer: "שלום מהמטבח! השקשוקה הביתית שלנו לא מכילה אגוזים כלל.",
  },
  "3": {
    dish: "סלט עוף ופקאן מסוכר",
    nuts: true,
    answer: "שלום מהמטבח! סלט העוף שלנו כן מכיל אגוזי פקאן מסוכרים.",
  },
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Content-Type": "application/json; charset=utf-8",
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    const url = new URL(request.url);
    const dishId = url.searchParams.get("dish")?.trim();
    const item = dishId ? DISHES[dishId] : null;

    if (!item) {
      return new Response(
        JSON.stringify({
          error: "המנה לא נמצאה בתפריט של השף. נסו לבחור מנה 1, 2 או 3.",
        }),
        {
          status: 404,
          headers: CORS_HEADERS,
        }
      );
    }

    return new Response(
      JSON.stringify({
        dish: item.dish,
        nuts: item.nuts,
        answer: item.answer,
      }),
      {
        status: 200,
        headers: CORS_HEADERS,
      }
    );
  },
};
