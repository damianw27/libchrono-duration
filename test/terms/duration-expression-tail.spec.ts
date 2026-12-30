import { defaultOptions } from '$core/default-options';
import { parseOptions } from '$core/option-utils';
import { DurationExpressionTail } from '$terms/duration-expression-tail';
import { ExpressionOperator } from '$terms/types/expression-operator';
import { AntlrMocks } from '$test/_helpers_/antlr-mocks';

describe('DurationExpressionTail', () => {
	const opt = parseOptions(defaultOptions);
	const antlrMocks = new AntlrMocks();

	describe('#of', () => {
		it('should create a tail with SUB operator when ADD is undefined', () => {
			const context = antlrMocks.durationExpressionTailContextSubMock;
			const result = DurationExpressionTail.of(context);
			expect(result.getOperator()).toBe(ExpressionOperator.SUB);
		});

		it('should create a tail with ADD operator when ADD is defined', () => {
			const context = antlrMocks.durationExpressionTailContextAddMock;
			const result = DurationExpressionTail.of(context);
			expect(result.getOperator()).toBe(ExpressionOperator.ADD);
		});
	});

	describe('#getOperator', () => {
		it('should return SUB for a tail with ADD undefined', () => {
			const context = antlrMocks.durationExpressionTailContextSubMock;
			const result = DurationExpressionTail.of(context);
			expect(result.getOperator()).toBe(ExpressionOperator.SUB);
		});

		it('should return ADD for a tail with ADD defined', () => {
			const context = antlrMocks.durationExpressionTailContextAddMock;
			const result = DurationExpressionTail.of(context);
			expect(result.getOperator()).toBe(ExpressionOperator.ADD);
		});
	});

	describe('#apply', () => {
		it('should subtract term value from timestamp for SUB', () => {
			const context = antlrMocks.durationExpressionTailContextSubMock;
			const result = DurationExpressionTail.of(context);
			expect(result.apply(21577290200, opt)).toBe(20000000000);
		});

		it('should add term value to timestamp for ADD', () => {
			const context = antlrMocks.durationExpressionTailContextAddMock;
			const result = DurationExpressionTail.of(context);
			expect(result.apply(100, opt)).toBe(1577290300);
		});

		it('should throw Unsupported for an unknown operator', () => {
			const context = antlrMocks.durationExpressionTailContextAddMock;
			const result = DurationExpressionTail.of(context);
			Object.defineProperty(result, 'operator', { value: 'unsupported' });
			expect(() => result.apply(100, opt)).toThrow(new Error('Unsupported'));
		});
	});
});
