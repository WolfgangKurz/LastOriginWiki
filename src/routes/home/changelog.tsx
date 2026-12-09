import { FunctionalComponent } from "preact";

import ChangelogItem from "@/routes/changelog/components/changelog-item";
import { BY } from "@/routes/changelog/components/badges";

const Changelog: FunctionalComponent = () => <>
	<ChangelogItem title="Build 13250" date="2026-12-10"
		bugfix={ <>
			<li>아군 또는 적군에 특정 버프가 존재할 때 발동하는 효과의 발동 조건이 표시되지 않던 점을 수정했습니다.</li>
		</> }
	/>
	<ChangelogItem title="Build 13248" date="2026-12-06"
		new={ <>
			<li><BY>세계 정보</BY>에 메인스토리 1지역의 사이드 스테이지가 추가되었습니다.</li>
			<li><BY>스토리</BY>에 메인스토리 1지역 사이드 스테이지의 스토리가 추가되었습니다.</li>
			<li>신규 소모품 및 스티커의 정보가 추가되었습니다.</li>
		</> }
		update={ <>
			<li>이벤트 <BY>은둔한 여신의 궁전</BY> 복각이 시작되었습니다.</li>
			<li>이벤트 <BY>수상한 연구소의 사라진 대학원생</BY>이 종료되었습니다.</li>
			<li>전투원 <BY>해체자 아자즈</BY>, <BY>아크로바틱 써니</BY>, <BY>T-9 그렘린</BY>, <BY>포츈</BY>, <BY>스파토이아</BY> 등 일부 전투원의 스킬 정보가 갱신되었습니다.</li>
			<li>적 정보가 갱신되었습니다.</li>
			<li>일부 장비의 적용 대상 및 획득처 정보가 갱신되었습니다.</li>
			<li>일부 스토리 대사와 연출 정보가 갱신되었습니다.</li>
			<li>총력전 정보가 갱신되었습니다.</li>
		</> }
		bugfix={ <>
			<li><BY>세계 정보</BY>에서 13지역의 일부 노드가 올바른 위치에 표시되지 않던 점을 수정했습니다.</li>
		</> }
		site={ <>
			<li><BY>세계 정보</BY>에서 사이드 및 EX 스토리 노드가 해당 종류의 아이콘으로 표시되도록 개선했습니다.</li>
		</> }
	/>
</>;
export default Changelog;
