import { AdminGraphqlClient } from "@shopify/shopify-app-remix/server";
import { GRAPHQL_MUTATION_CREATE_DISCOUNT } from "../graphql/discount.shopify";

export async function createShippingDiscount(
  graphql: AdminGraphqlClient,
  code: string,
  body: string,
) {
  try {
    const VARIABLES = {
      functionId: "6120a0df-8339-43f3-ad12-d6dbbe4ba85b",
      title: code,
      startsAt: "2025-08-30",
      metafields: {
        key: "app_discount",
        value: body,
        type: "string",
      },
    };

    const response = await graphql(GRAPHQL_MUTATION_CREATE_DISCOUNT, {
      variables: VARIABLES,
    });

    const { data: adminData } = await response.json();
    return adminData;
  } catch (error) {
    console.log(error);
  }
}
