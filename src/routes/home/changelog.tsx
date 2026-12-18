import { FunctionalComponent } from "preact";

import ChangelogItem from "@/routes/changelog/components/changelog-item";
import { BY } from "@/routes/changelog/components/badges";

const Changelog: FunctionalComponent = () => <>
	<ChangelogItem title="Build 13252" date="2026-12-19"
		new={ <>
			<li>신규 전투원 <BY>키위</BY>, <BY>랑카</BY>의 정보가 추가되었습니다.</li>
			<li>신규 장비 <BY>Rabbit's Foot 8000</BY>, <BY>L.A.N.G.K.A</BY>의 정보가 추가되었습니다.</li>
			<li>전투원 <BY>T-2 브라우니</BY>의 신규 스킨 정보가 추가되었습니다.</li>
			<li><BY>세계 정보</BY>에 이벤트 <BY>쫓는 토끼와 도망치는 늑대</BY> 지역이 추가되었습니다.</li>
			<li><BY>스토리</BY>에 이벤트 <BY>쫓는 토끼와 도망치는 늑대</BY>의 스토리가 추가되었습니다.</li>
			<li>일부 BGM이 추가되었습니다.</li>
			<li>신규 소모품, 스티커 및 로비 배경의 정보가 추가되었습니다.</li>
		</> }
		update={ <>
			<li>이벤트 <BY>쫓는 토끼와 도망치는 늑대</BY>가 시작되었습니다.</li>
			<li>이벤트 <BY>은둔한 여신의 궁전</BY> 복각이 종료되었습니다.</li>
			<li>전투원 <BY>T-9 그렘린</BY>, <BY>포츈</BY>의 스킬 정보가 갱신되었습니다.</li>
			<li>일부 전투원의 스킨 정보가 갱신되었습니다.</li>
			<li>일부 전투원 및 장비의 획득처 정보가 갱신되었습니다.</li>
			<li>적 정보가 갱신되었습니다.</li>
			<li>임무 정보가 갱신되었습니다.</li>
			<li>일부 스토리 연출 정보가 갱신되었습니다.</li>
		</> }
		bugfix={ <>
			<li><BY>스토리</BY>에서 일부 캐릭터가 대사를 넘길 때마다 좌우가 반전되던 점을 수정했습니다.</li>
			<li><BY>스토리</BY>에서 메인스토리 1지역 사이드 스테이지의 캐릭터 방향, 위치, 크기 연출이 올바르게 표시되지 않던 점을 수정했습니다.</li>
		</> }
		site={ <>
			<li><BY>스토리</BY>에서 현재 및 이후 대사에 필요한 글꼴을 미리 불러오도록 개선했습니다.</li>
			<li><BY>스토리</BY>의 배경 기본 표시 방식을 원본 비율 유지로 변경했습니다.</li>
		</> }
	/>
</>;
export default Changelog;
