import { Divider, Page } from "@shopify/polaris";
import { useRuleForm } from "./hooks";
import DiscountSettings from "./components/DiscountSettings";

export default function Rule() {
  const form = useRuleForm();

  return (
    <>
      <Page title="Add Rule" backAction={{ url: "/app" }}>
        <DiscountSettings form={form} />
        <br />
        <br />
        <Divider />
      </Page>
    </>
  );
}
