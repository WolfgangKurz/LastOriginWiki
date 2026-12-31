import { FunctionalComponent } from "preact";

import ChangelogItem from "@/routes/changelog/components/changelog-item";
import { BY, BR } from "@/routes/changelog/components/badges";

const Changelog: FunctionalComponent = () => <>
	<ChangelogItem title="Build 13257" date="2026-12-31"
		new={ <>
			<li><BY>세계 정보</BY>에 메인스토리 2지역의 사이드 스테이지 EP9-1B~5B가 추가되었습니다.</li>
			<li>신규 로비 배경 <BY>종말 속 피어나는 희망</BY>의 낮, 밤, 여명 정보가 추가되었습니다.</li>
			<li>신규 소모품의 정보가 추가되었습니다.</li>
		</> }
		update={ <>
			<li>총력전 시즌 정보가 갱신되었습니다.</li>
			<li>전투원 <BY>랑카</BY>의 일부 스킬 효과 발동 조건이 갱신되었습니다.</li>
			<li>전투원 <BY>펍 헤드</BY>의 소개 및 호감도 정보가 갱신되었습니다.</li>
			<li>일부 전투원 및 장비의 획득처 정보가 갱신되었습니다.</li>
			<li>일부 이벤트의 보상 및 탐색 정보가 갱신되었습니다.</li>
		</> }
		bugfix={ <>
			<li>일부 Spine 모델에서 원스토어/구글 버전에 맞는 스킨과 애니메이션이 적용되지 않던 점을 수정했습니다.</li>
		</> }
		skin={ <>
			<li>전투원 <BY>커넥터 유미</BY>의 스킨 <BR>함내방송: DJ 유미의 로파이 힙합 트랙</BR>의 정보가 추가되었습니다.</li>
			<li>전투원 <BY>펍 헤드</BY>의 스킨 <BR>퍼펙트 펍 헤드</BR>의 정보가 추가되었습니다.</li>
			<li>전투원 <BY>키위</BY>, <BY>랑카</BY>, <BY>T-2 브라우니</BY>의 스킨 가격 정보가 갱신되었습니다.</li>
			<li>전투원 <BY>T-2 브라우니</BY>의 일부 스킨 작가 및 모델 정보가 갱신되었습니다.</li>
		</> }
		dialogue={ <>
			<li><span class="badge bg-light text-dark">KST 2026-12-31 20:04:59</span>까지 추가/수정된 대사들이 반영되었습니다.</li>
			<li>전투원 <BY>키위</BY>, <BY>랑카</BY>, <BY>T-2 브라우니</BY>, <BY>펍 헤드</BY>의 대사 정보가 추가/수정되었습니다.</li>
		</> }
	/>
</>;
export default Changelog;
