import { Prisma, PrismaClient } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/library";

export async function getDiscountRules(
  prismaArgs: Prisma.DiscountRulesFindManyArgs<DefaultArgs>,
  db: PrismaClient,
) {
  try {
    const discountRules = await db.discountRules.findMany(prismaArgs);
    return discountRules;
  } catch (error) {
    console.log(error);
  }
}

export async function getDiscountRule(
  prismaArgs: Prisma.DiscountRulesFindUniqueArgs<DefaultArgs>,
  db: PrismaClient,
) {
  try {
    const discountRule = await db.discountRules.findUnique(prismaArgs);
    return discountRule;
  } catch (error) {
    console.log(error);
  }
}

export type DiscountRule = Awaited<ReturnType<typeof createdDiscountRule>>;

export async function createdDiscountRule(
  prismaArgs: Prisma.DiscountRulesCreateArgs<DefaultArgs>,
  db: PrismaClient,
) {
  try {
    const createdDiscountRule = await db.discountRules.create(prismaArgs);
    console.log(createdDiscountRule, "createDiscountRule");
    return createdDiscountRule;
  } catch (error) {
    console.log(error);
  }
}

export async function updatedDiscountRule(
  prismaArgs: Prisma.DiscountRulesUpdateArgs<DefaultArgs>,
  db: PrismaClient,
) {
  try {
    const updatedDiscountRule = await db.discountRules.update(prismaArgs);
    console.log(updatedDiscountRule, "updatedDiscountRule");
    return updatedDiscountRule;
  } catch (error) {
    console.log(error);
  }
}

export async function deletedDiscountRule(
  prismaArgs: Prisma.DiscountRulesDeleteArgs<DefaultArgs>,
  db: PrismaClient,
) {
  try {
    const deletedDiscountRule = await db.discountRules.delete(prismaArgs);
    console.log(deletedDiscountRule, "deletedDiscountRule");
    return deletedDiscountRule;
  } catch (error) {
    console.log(error);
  }
}

export async function deletedManyDiscountRule(
  prismaArgs: Prisma.DiscountRulesDeleteManyArgs<DefaultArgs>,
  db: PrismaClient,
) {
  try {
    const deletedDiscountRules = await db.discountRules.deleteMany(prismaArgs);
    console.log(deletedDiscountRules, "deletedDiscountRule");
    return deletedDiscountRules;
  } catch (error) {
    console.log(error);
  }
}
