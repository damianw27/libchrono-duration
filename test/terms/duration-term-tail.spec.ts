import { DurationTermTail } from '$terms/duration-term-tail';
import { TermOperator } from '$terms/types/term-operator';
import { AntlrMocks } from '$test/_helpers_/antlr-mocks';
import type { DurationTermTailContext } from '$generated/context/duration-term-tail-context';

describe('DurationTermTail', () => {
	const antlrMocks = new AntlrMocks();

	describe('#of', () => {
		it('should create a tail with MUL operator when DIV is undefined', () => {
			const context = antlrMocks.durationTermTailMulContextMock;
			const result = DurationTermTail.of(context);
			expect(result.getOperator()).toBe(TermOperator.MUL);
		});

		it('should create a tail with DIV operator when DIV is defined', () => {
			const context = antlrMocks.durationTermTailDivContextMock;
			const result = DurationTermTail.of(context);
			expect(result.getOperator()).toBe(TermOperator.DIV);
		});
	});

	describe('#getOperator', () => {
		it('should return MUL for a tail with DIV undefined', () => {
			const context = antlrMocks.durationTermTailMulContextMock;
			const result = DurationTermTail.of(context);
			expect(result.getOperator()).toBe(TermOperator.MUL);
		});

		it('should return DIV for a tail with DIV defined', () => {
			const context = antlrMocks.durationTermTailDivContextMock;
			const result = DurationTermTail.of(context);
			expect(result.getOperator()).toBe(TermOperator.DIV);
		});
	});

	describe('#apply', () => {
		it('should multiply timestamp by scalar for MUL', () => {
			const context = antlrMocks.durationTermTailMulContextMock;
			const result = DurationTermTail.of(context);
			expect(result.apply(500)).toBe(2000);
		});

		it('should divide timestamp by scalar for DIV', () => {
			const context = antlrMocks.durationTermTailDivContextMock;
			const result = DurationTermTail.of(context);
			expect(result.apply(1000)).toBe(500);
		});

		it('should use zero when scalar text is null', () => {
			const context = {
				...antlrMocks.durationTermTailMulContextMock,
				valueStatement: () => ({ getText: () => null }),
			} as unknown as DurationTermTailContext;
			const result = DurationTermTail.of(context);
			expect(result.apply(1000)).toBe(0);
		});

		it('should throw Unsupported for an unknown operator', () => {
			const context = antlrMocks.durationTermTailMulContextMock;
			const result = DurationTermTail.of(context);
			Object.defineProperty(result, 'operator', { value: 'unsupported' });
			expect(() => result.apply(1000)).toThrow(new Error('Unsupported'));
		});
	});
});
