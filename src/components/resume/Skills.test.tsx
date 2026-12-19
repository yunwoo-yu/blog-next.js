// @vitest-environment jsdom

import { render, screen, within } from '@testing-library/react';

import RESUME, { getSkills, SKILL_GROUPS } from '@/constant/resume';

import Skills from './Skills';

const normalize = (skill: string) => skill.toLowerCase();

describe('기술 스택', () => {
	it('분야 묶음이 경력의 기술을 빠짐없이, 한 번씩만 덮는다', () => {
		const grouped = SKILL_GROUPS.flatMap(group => group.skills).map(normalize);
		const careerSkills = getSkills(RESUME.careers).map(normalize);

		expect(grouped).toEqual(expect.arrayContaining(careerSkills));
		expect(new Set(grouped).size).toBe(grouped.length);
	});

	it('분야마다 분야 이름과 기술 목록 두 칸을 한 줄에 보여 준다', () => {
		render(<Skills />);

		const section = screen.getByRole('region', { name: '기술 스택' });
		const rows = within(section).getAllByTestId('skill-group');

		expect(rows).toHaveLength(SKILL_GROUPS.length);
		rows.forEach((row, index) => {
			const group = SKILL_GROUPS[index];
			expect(row.childElementCount).toBe(2);
			expect(row).toHaveTextContent(group.label);
			expect(
				within(row)
					.getAllByRole('listitem')
					.map(item => item.textContent),
			).toEqual(group.skills);
		});
	});
});
