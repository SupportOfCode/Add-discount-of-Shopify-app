import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
import { Page } from "@shopify/polaris";
import { authenticate } from "app/shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
    return null;
 };

export const action = async ({ request }: ActionFunctionArgs) => { 
    return null;
};

export default function Index() {
    return (
        <Page>Hello world</Page>
    );
}