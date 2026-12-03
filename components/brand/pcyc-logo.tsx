import { cn } from '@/lib/utils';

/** Traced from public/images/logo/pcyc-transparent-logo.png (0.24% pixel difference), one path per moving part. */
const PARTS = {
  p: 'M 178 988.9 L 178 1283 245 1283 L 312 1283 312 1174.1 L 312 1065.2 364.2 1064.6 C 392.9 1064.4 420.3 1063.6 425 1063.0 C 540.2 1048.3 606.4 961.5 591.4 844.8 C 580.7 762.3 524.5 710.8 430.5 697.2 C 421.0 695.8 402.4 695.6 298.7 695.2 L 178 694.8 178 988.9 M 312 880.1 L 312 958.2 341.2 957.7 C 361.9 957.3 373.0 956.6 379.2 955.5 C 431.4 945.8 453.7 921.0 451.6 875 C 449.3 823.7 415.2 802 337.4 802 L 312 802 312 880.1',
  left: 'M 884.5 686.6 C 820.4 694.8 754.3 724.8 706.7 767.4 C 585.4 875.9 569.0 1045.7 667.8 1169.9 C 727.1 1244.4 823.2 1292.8 912.1 1292.9 L 921.8 1293 934.2 1279.2 C 977.6 1231.1 1011.0 1189.1 1035.6 1151.8 C 1048.9 1131.8 1049.4 1130.8 1045.2 1133.8 C 1033.6 1142.0 998.5 1154.8 977.9 1158.4 C 909.0 1170.3 838.8 1150.5 798.5 1107.8 C 735.7 1041.3 732.0 951.6 789.2 879.7 C 834.0 823.3 927.2 800.8 1006.3 827.2 C 1029.2 834.8 1039.9 839.6 1051.3 847.4 C 1059.7 853.1 1059.6 852.6 1050.3 837.2 C 1017.0 781.7 979.2 741.4 918.8 697.0 C 900.4 683.4 902.9 684.2 884.5 686.6',
  right: 'M 1611 684.9 C 1578.7 687.0 1546.9 694.2 1515.5 706.6 C 1490.7 716.4 1490.5 716.6 1488.5 725.2 C 1466.0 820.0 1400.2 955.6 1325.1 1062 L 1321.9 1066.5 1325.8 1078 C 1359.7 1178.0 1448.2 1258.2 1553.4 1283.9 C 1583.3 1291.2 1605.7 1293.5 1640.3 1292.6 C 1708.9 1291.0 1761.8 1277.2 1809.5 1248.6 C 1825.3 1239.1 1827.1 1247.3 1794.8 1182.6 C 1779.2 1151.4 1766.2 1126 1765.9 1126 C 1765.6 1126 1761.0 1128.8 1755.7 1132.3 C 1728.8 1150.0 1687.7 1161.3 1650 1161.2 C 1571.9 1161.1 1515.9 1132.4 1481.5 1075.2 C 1443.7 1012.1 1450.2 938.1 1498.9 878.0 C 1542.7 823.9 1633.7 801.6 1711.1 826.0 C 1735.1 833.5 1756.1 843.2 1763.7 850.2 C 1764.9 851.4 1766.1 852.1 1766.3 851.9 C 1768.2 849.9 1822.9 738.5 1822.3 738.0 C 1818.7 734.8 1797.1 721.1 1790.1 717.6 C 1744.6 694.7 1670.1 681.2 1611 684.9',
  body: 'M 1434.1 448.2 C 1433.5 449.0 1431.0 459.7 1428.6 472.0 C 1390.8 661.6 1321.8 742.6 1209.0 729.5 C 1170.0 725.0 1142.7 716.4 1055.5 681.5 C 1001.0 659.6 978.8 651.5 945.1 641.0 C 864.9 615.9 800 606.3 800 619.4 C 800 622.9 804.1 625.9 820.7 634.5 C 876.6 663.7 949.6 716.2 985.1 752.6 C 1058.5 828.2 1103.4 925.6 1098.0 997.5 C 1091.7 1081.7 1038.4 1166.9 895.5 1321.4 C 846.6 1374.3 832.9 1391.8 832.6 1401.7 C 832.0 1425.6 941.2 1384.1 1038 1323.7 C 1171.1 1240.5 1279.2 1136.4 1353.1 1020.5 C 1489.8 805.8 1537.0 611.1 1480.5 495.5 C 1466.3 466.5 1440.7 440.4 1434.1 448.2',
  head: 'M 1177 426.4 C 1146.3 431.9 1118.3 449.8 1099.7 475.7 C 1068.3 519.4 1069.3 582.9 1102.0 627.0 C 1170.1 718.8 1307.5 685.1 1322.6 573 C 1331.5 507.0 1288.4 443.0 1225.2 428.4 C 1211.7 425.2 1188.5 424.3 1177 426.4',
};

interface PcycLogoProps {
  className?: string;
  /** Keeps the figure swaying after it arrives. Use once per page, for the hero. */
  alive?: boolean;
  /** Leave out when the name is written next to the logo. */
  label?: string;
  /** Trims the empty square around the mark, for a wide lockup with a word under it. */
  cropped?: boolean;
}

/** The letters set down, the figure rises between them, and the head lands last. */
export function PcycLogo({ className, alive = false, label, cropped = false }: PcycLogoProps) {
  return (
    <svg
      viewBox={cropped ? '160 410 1680 1010' : '0 0 1967 1983'}
      className={cn('pcyc-logo text-[#fefcf1]', alive && 'pcyc-logo-alive', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <g className="logo-spread logo-spread-p">
        <path className="logo-letter logo-letter-1" fill="currentColor" fillRule="evenodd" d={PARTS.p} />
      </g>
      <g className="logo-spread logo-spread-left">
        <path className="logo-letter logo-letter-2" fill="currentColor" fillRule="evenodd" d={PARTS.left} />
      </g>
      <g className="logo-spread logo-spread-right">
        <path className="logo-letter logo-letter-3" fill="currentColor" fillRule="evenodd" d={PARTS.right} />
      </g>
      <g className="logo-leap">
        <g className="logo-sway">
          <path className="logo-body" fill="#e0a861" d={PARTS.body} />
          <g className="logo-nod">
            <path className="logo-head" fill="#e0a861" d={PARTS.head} />
          </g>
        </g>
      </g>
    </svg>
  );
}
