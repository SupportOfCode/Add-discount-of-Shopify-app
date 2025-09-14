import { ActionFunctionArgs } from "@remix-run/node";
import { authenticate } from "app/shopify.server";
import {
  createdDiscountRule,
  DiscountRule,
} from "app/models/rules/rules.server";
import db from "app/db.server";
import { createShippingDiscount } from "app/models/shopify/discounts.server";

export default async function action({ request }: ActionFunctionArgs) {
  const context = await authenticate.admin(request);
  const formData = await request.formData();
  const body = formData.get("body") as string;
  const parseBody = JSON.parse(body) as DiscountRule;

  console.log("parse body", JSON.stringify(parseBody, null, 2));

  try {
    if (request.method === "POST") {
      const data: Parameters<typeof createdDiscountRule>[0]["data"] = {
        shop: context.session.shop,
        ruleEnabled: parseBody?.ruleEnabled ?? true,
        automaticOrCode: parseBody?.automaticOrCode ?? "CODE",
        code: parseBody?.code ?? "",
        discountType: parseBody?.discountType || "PERCENTAGE",
        discountAmount: parseBody?.discountAmount ?? "0",
        shippingRateOption: parseBody?.shippingRateOption ?? "ALL_RATES",
        shippingRateName: parseBody?.shippingRateName ?? "",
        startDate: parseBody?.startDate ?? "",
        startTime: parseBody?.startTime ?? "",
        hasEndDate: parseBody?.hasEndDate ?? false,
        endDate: parseBody?.endDate ?? "",
        endTime: parseBody?.endTime ?? "",
      };

      const [shippingDiscount] = await Promise.all([
        createdDiscountRule({ data }, db),
        createShippingDiscount(context.admin.graphql, parseBody!.code, body),
      ]);
      return Response.json({ payload: shippingDiscount });
    }
    if (request.method === "PUT") {
    }
    if (request.method === "DELETE") {
    }
  } catch (err) {
    console.log(err);
  }
}
