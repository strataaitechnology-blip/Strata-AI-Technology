/**
 * Kaplan-Meier survival estimates calculated from the clinical dataset in the
 * project's public repository (TCGA-clinical-Dataset.csv): 177 patients with
 * LymphNodeStage 0 and 246 with LymphNodeStage 1 to 3, first 60 months.
 */
const NO_SPREAD =
  "M52 20H52.6V21.7H59.1V23.4H61.8V25.1H71.6V26.8H75.3V28.5H86.4V30.2H98.3V32.0H118.0V33.7H125.0V35.5H130.6V37.2H132.1V39.0H141.6V40.8H142.2V42.6H149.3V46.1H156.6V47.9H156.9V49.7H162.8V51.5H168.3V53.3H168.6V55.1H170.1V56.9H175.7V60.6H183.9V62.5H185.8V64.4H203.9V66.5H211.9V68.5H213.4V70.6H229.1V72.7H237.9V74.9H243.5V77.1H243.8V79.4H245.6V81.6H252.7V84.0H289.2V86.7H308.5V89.5H309.4V92.4H316.5V95.2H322.6V98.2H354.2V101.4H356.7V104.7H479.7V109.9H481.0V115.0H501.8V120.7H513.5V126.7H555.5V134.8H588.4V144.5H612";
const SPREAD =
  "M52 20H52.6V21.2H56.3V22.4H69.2V23.7H71.0V24.9H71.9V26.1H77.2V27.4H78.4V28.6H79.3V29.8H79.6V31.1H80.8V32.3H81.2V33.5H84.8V34.7H91.6V37.2H91.9V38.5H93.1V39.7H95.6V41.0H96.2V42.2H101.4V43.5H102.9V44.7H104.5V46.0H105.1V47.2H108.8V48.5H110.6V49.8H112.4V51.0H112.8V52.3H114.9V53.6H118.0V54.8H118.6V56.1H118.9V57.4H120.1V58.7H129.6V60.0H131.5V61.3H134.2V62.6H136.1V63.9H137.6V65.2H138.2V66.5H138.5V67.8H139.1V69.1H142.5V70.4H150.5V71.7H152.3V73.0H153.3V74.3H155.4V75.6H158.8V77.0H159.7V78.3H160.0V79.6H161.5V80.9H162.5V82.3H164.3V83.6H165.8V84.9H167.7V87.6H170.7V89.0H172.6V90.4H173.8V91.8H176.6V94.6H176.9V96.0H181.2V97.4H182.1V98.8H188.9V100.2H189.8V101.7H191.0V103.1H191.9V104.5H192.8V106.0H193.8V107.4H194.4V108.8H199.0V110.3H199.3V111.8H200.5V113.2H201.4V114.7H203.3V116.2H211.9V117.7H212.2V119.1H214.6V120.6H218.6V122.1H219.2V123.6H219.5V126.7H225.1V128.2H229.1V129.7H230.0V131.3H231.2V132.8H236.4V134.4H256.4V136.1H260.7V137.9H265.3V139.7H275.1V141.7H278.8V143.6H294.1V145.6H298.7V147.7H299.3V149.7H313.7V151.8H332.8V154.1H352.7V156.5H355.2V158.9H358.2V161.4H370.2V163.9H383.1V166.5H386.5V169.2H387.4V171.8H420.8V174.6H447.5V177.6H490.8V180.7H540.2V185.0H564.7V189.5H583.5V194.5H612";

export function SurvivalChart() {
  return (
    <figure>
      <svg
        viewBox="0 0 640 360"
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label="Line chart. Five years on, about 58% of patients whose cancer had not reached the lymph nodes were alive, compared with about 42% of those whose cancer had."
      >
        {[0, 50, 100].map((value) => (
          <g key={value}>
            <path d={`M52 ${320 - value * 3}H612`} stroke="#cbd5e1" />
            <text x="44" y={325 - value * 3} textAnchor="end" className="text-[22px] sm:text-[15px]" fill="#475569">
              {value}%
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((year) => (
          <text key={year} x={52 + year * 112} y="346" textAnchor={year === 0 ? "start" : year === 5 ? "end" : "middle"} className="text-[22px] sm:text-[15px]" fill="#475569">
            {year === 0 ? "Start" : year === 1 ? "1 year" : `${year}`}
          </text>
        ))}
        <path d={SPREAD} fill="none" stroke="#14171c" strokeWidth="3" />
        <path d={NO_SPREAD} fill="none" stroke="#1d4ed8" strokeWidth="3" />
        <text x="612" y="73" textAnchor="end" className="text-[24px] sm:text-[17px]" fontWeight="600" fill="#1d4ed8">
          Not in the lymph nodes
        </text>
        <text x="612" y="226" textAnchor="end" className="text-[24px] sm:text-[17px]" fontWeight="600" fill="#14171c">
          Spread to the lymph nodes
        </text>
      </svg>
      <figcaption className="mt-4 text-sm leading-relaxed text-muted">
        Share of patients still alive, by whether the cancer had reached their lymph nodes. Drawn from
        423 records in the project&rsquo;s public dataset.
      </figcaption>
    </figure>
  );
}
