import { defaultOptions } from '$core/default-options';
import { parseOptions } from '$core/option-utils';
import type { DurationStatementContext } from '$generated/context/duration-statement-context';
import { DurationStatement } from '$terms/duration-statement';
import { AntlrMocks } from '$test/_helpers_/antlr-mocks';

const statementContextWithWeeksText = (
	text: string,
): DurationStatementContext =>
	({
		weeksStatement: () => ({ getText: () => text }),
		daysStatement: () => null,
		hoursStatement: () => null,
		minutesStatement: () => null,
		secondsStatement: () => null,
		millisecondsStatement: () => null,
	}) as unknown as DurationStatementContext;

describe('DurationStatement', () => {
	const opt = parseOptions(defaultOptions);
	const antlrMocks = new AntlrMocks();

	describe('#solve', () => {
		it('should return 0 if all duration units are absent', () => {
			const context = antlrMocks.durationStatementContextEmptyMock;
			const statement = new DurationStatement(context);
			const result = statement.solve(opt);
			expect(result).toBe(0);
		});

		it('should correctly compute the duration in milliseconds', () => {
			const context = antlrMocks.durationStatementContext1Mock;
			const statement = new DurationStatement(context);
			const result = statement.solve(opt);
			expect(result).toBe(788645100);
		});

		it('should ignore unrecognized units', () => {
			const context = antlrMocks.durationStatementContextUnrecognizedMock;
			const statement = new DurationStatement(context);
			const result = statement.solve(opt);
			expect(result).toBe(173045100);
		});

		it('should return 0 if all duration units have zero value', () => {
			const context = antlrMocks.durationStatementContextZeroMock;
			const statement = new DurationStatement(context);
			const result = statement.solve(opt);
			expect(result).toBe(0);
		});

		it('should return 0 when unit text contains no digits', () => {
			for (const text of ['weeks', '', 'Infinity']) {
				const statement = new DurationStatement(
					statementContextWithWeeksText(text),
				);
				expect(statement.solve(opt)).toBe(0);
			}
		});

		it('should preserve fractional values in unit text', () => {
			const statement = new DurationStatement(
				statementContextWithWeeksText('1.5w'),
			);
			expect(statement.solve(opt)).toBe(907200000);
		});

		it('should extract digits that follow the unit text', () => {
			const statement = new DurationStatement(
				statementContextWithWeeksText('weeks12'),
			);
			expect(statement.solve(opt)).toBe(7257600000);
		});
	});
});
