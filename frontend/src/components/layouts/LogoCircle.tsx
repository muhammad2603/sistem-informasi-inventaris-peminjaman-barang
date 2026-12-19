import { Package } from "lucide-react";

export default function LogoCircle() {
    return (
        <>
            <div className="outer-logo-circle absolute top-1/2 left-1/2 -translate-1/2 w-55 h-55 bg-gray-25 border border-solid border-gray-200 rounded-full"></div>
            <div className="logo-circle absolute top-1/2 left-1/2 -translate-1/2 w-27.5 h-27.5 bg-white border border-solid border-gray-200 rounded-full"></div>
            <svg className='absolute top-1/2 left-1/2 -translate-1/2' width="382" height="382" viewBox="0 0 382 382" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="136" y1="190.5" y2="190.5" stroke="url(#paint0_linear_76_3534)" />
                <line x1="190.5" y1="136" x2="190.5" stroke="url(#paint1_linear_76_3534)" />
                <line x1="190.5" y1="246" x2="190.5" y2="382" stroke="url(#paint2_linear_76_3534)" />
                <line x1="246" y1="190.5" x2="382" y2="190.5" stroke="url(#paint3_linear_76_3534)" />
                <line x1="150.007" y1="155.668" x2="26.6667" y2="45.3727" stroke="url(#paint4_linear_76_3534)" />
                <line x1="232.333" y1="155.668" x2="355.674" y2="45.3727" stroke="url(#paint5_linear_76_3534)" />
                <line x1="231.333" y1="227.627" x2="354.674" y2="337.923" stroke="url(#paint6_linear_76_3534)" />
                <line x1="150.007" y1="227.627" x2="26.6667" y2="337.923" stroke="url(#paint7_linear_76_3534)" />
                <defs>
                    <linearGradient id="paint0_linear_76_3534" x1="0" y1="189.5" x2="136" y2="189.5" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#C8C8C8" stop-opacity="0" />
                        <stop offset="0.370192" stop-color="#C8C8C8" stop-opacity="0.3" />
                        <stop offset="0.682692" stop-color="#C8C8C8" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_76_3534" x1="191.5" y1="0" x2="191.5" y2="136" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#C8C8C8" stop-opacity="0" />
                        <stop offset="0.370192" stop-color="#C8C8C8" stop-opacity="0.3" />
                        <stop offset="0.682692" stop-color="#C8C8C8" />
                    </linearGradient>
                    <linearGradient id="paint2_linear_76_3534" x1="191.5" y1="382" x2="191.5" y2="246" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#C8C8C8" stop-opacity="0" />
                        <stop offset="0.370192" stop-color="#C8C8C8" stop-opacity="0.3" />
                        <stop offset="0.682692" stop-color="#C8C8C8" />
                    </linearGradient>
                    <linearGradient id="paint3_linear_76_3534" x1="382" y1="189.5" x2="246" y2="189.5" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#C8C8C8" stop-opacity="0" />
                        <stop offset="0.370192" stop-color="#C8C8C8" stop-opacity="0.3" />
                        <stop offset="0.682692" stop-color="#C8C8C8" />
                    </linearGradient>
                    <linearGradient id="paint4_linear_76_3534" x1="27.3333" y1="44.6273" x2="150.674" y2="154.923" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#C8C8C8" stop-opacity="0" />
                        <stop offset="0.370192" stop-color="#C8C8C8" stop-opacity="0.3" />
                        <stop offset="0.682692" stop-color="#C8C8C8" />
                    </linearGradient>
                    <linearGradient id="paint5_linear_76_3534" x1="355.007" y1="44.6273" x2="231.667" y2="154.923" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#C8C8C8" stop-opacity="0" />
                        <stop offset="0.370192" stop-color="#C8C8C8" stop-opacity="0.3" />
                        <stop offset="0.682692" stop-color="#C8C8C8" />
                    </linearGradient>
                    <linearGradient id="paint6_linear_76_3534" x1="354.007" y1="338.668" x2="230.667" y2="228.373" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#C8C8C8" stop-opacity="0" />
                        <stop offset="0.370192" stop-color="#C8C8C8" stop-opacity="0.3" />
                        <stop offset="0.682692" stop-color="#C8C8C8" />
                    </linearGradient>
                    <linearGradient id="paint7_linear_76_3534" x1="27.3333" y1="338.668" x2="150.674" y2="228.373" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#C8C8C8" stop-opacity="0" />
                        <stop offset="0.370192" stop-color="#C8C8C8" stop-opacity="0.3" />
                        <stop offset="0.682692" stop-color="#C8C8C8" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="brand-logo absolute top-1/2 left-1/2 -translate-1/2 flex justify-center items-center w-12 h-12 bg-gray-200 text-white rounded-[11px]">
                <Package size={24} color="#fff" strokeWidth={1.7} />
            </div>
        </>
    )
}