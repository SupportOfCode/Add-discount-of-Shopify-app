import { SkeletonDisplayText } from "@shopify/polaris";

export default function Skeleton() {
    return (
        <div className="bannerSkeleton">
            <SkeletonDisplayText maxWidth="100%"/>
        </div>
    )
}