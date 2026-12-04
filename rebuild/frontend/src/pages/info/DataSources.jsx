import { useTranslation } from "react-i18next";
import { definitionReferences, sourceCaveats, sourceGroups } from "./dataSources.js";
import "./DataSources.css";

const tableGroups = sourceGroups.map((group) => ({
  ...group,
  sourceRows: group.rows.reduce((groups, row) => {
    const matchingSource = groups.find((rows) => rows[0][0] === row[0]);
    if (matchingSource) {
      matchingSource.push(row);
    } else {
      groups.push([row]);
    }
    return groups;
  }, []),
}));

function DataSources() {
  const { t } = useTranslation();
  return (
    <article className="sources-page">
      <div className="sources-page__inner">
      <header className="sources-page__header">
        <h1>{t("데이터 출처·기준")}</h1>
        <p className="sources-page__intro">{t("실제로 수집·저장된 자료를 기준으로 출처, 수록 기간과 사용 화면을 안내합니다.")}</p>
      </header>
      {tableGroups.map(({ id, title, sourceRows }) => (
        <section className="sources-page__section" key={id} aria-labelledby={`sources-${id}`}>
          <div className="sources-page__table-scroll" role="region" aria-labelledby={`sources-${id}`} tabIndex={0}>
            <table className="sources-page__table">
              <caption id={`sources-${id}`} className="sources-page__sr-only">{t(title)}</caption>
              <colgroup><col /><col /><col /><col /><col /></colgroup>
              <thead><tr>{["출처", "자료", "자료기간", "쓰이는 메뉴", "특이사항"].map((label) => <th scope="col" key={label}>{t(label)}</th>)}</tr></thead>
              {sourceRows.map((rows) => <tbody key={rows[0][1]}>{rows.map(([source, material, period, menus], index) => (
                <tr key={material}>
                  {index === 0 && <th scope={rows.length > 1 ? "rowgroup" : "row"} rowSpan={rows.length}>{t(source)}</th>}
                  <td className="sources-page__material">{t(material)}</td>
                  <td className="sources-page__period">{t(period)}</td>
                  <td className="sources-page__menus">{t(menus)}</td>
                  <td className={`sources-page__caveat${sourceCaveats[material] === "-" ? " is-empty" : ""}`}>{t(sourceCaveats[material])}</td>
                </tr>
              ))}</tbody>)}
            </table>
          </div>
        </section>
      ))}
      <section className="sources-page__references" aria-labelledby="sources-references">
          <h2 id="sources-references">{t("참고 사항")}</h2>
          <p>{t("수록 기간은 DB 조회 기준이며, 아래 공식 안내는 지표의 정의와 해석 범위를 확인하는 데 사용했습니다. 수집본에 어떤 기준이 적용됐는지 확인되지 않은 부분은 특이사항에 표시했습니다.")}</p>
          <ul>{definitionReferences.map(({ title, url }) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{t(title)}</a></li>)}</ul>
      </section>
      </div>
    </article>
  );
}

export default DataSources;
