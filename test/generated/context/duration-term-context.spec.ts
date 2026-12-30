import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationTermContext } from '$generated/context/duration-term-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

const parser = DurationGrammarUtils.getParser('10d * 2');
const context = parser.durationExpression().durationTerm();

describe('DurationTermContext', () => {
	describe('#constructor', () => {
		it('should construct context from parser rule', () => {
			expect(context).toBeInstanceOf(DurationTermContext);
		});
	});

	describe('#durationFactor', () => {
		it('should return first duration factor', () => {
			expect(context.durationFactor().getText()).toBe('10d');
		});
	});

	describe('#durationTermTail_list', () => {
		it('should return all term tails', () => {
			expect(context.durationTermTail_list()).toHaveLength(1);
		});
	});

	describe('#durationTermTail', () => {
		it('should return indexed term tail', () => {
			expect(context.durationTermTail(0).getText()).toBe('*2');
		});
	});

	describe('#ruleIndex', () => {
		it('should return term rule index', () => {
			expect(context.ruleIndex).toBe(DurationParser.RULE_durationTerm);
		});
	});

	describe('#enterRule', () => {
		it('should call listener enter callback when provided', () => {
			const listener = new DurationListener();
			listener.enterDurationTerm = jest.fn();

			context.enterRule(listener);

			expect(listener.enterDurationTerm).toHaveBeenCalledWith(context);
		});

		it('should allow listener without enter callback', () => {
			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call listener exit callback when provided', () => {
			const listener = new DurationListener();
			listener.exitDurationTerm = jest.fn();

			context.exitRule(listener);

			expect(listener.exitDurationTerm).toHaveBeenCalledWith(context);
		});

		it('should allow listener without exit callback', () => {
			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#accept', () => {
		it('should call visitor method when provided', () => {
			const visitor = new DurationVisitor<string>();
			visitor.visitDurationTerm = jest.fn(() => 'term');

			expect(context.accept(visitor)).toBe('term');
			expect(visitor.visitDurationTerm).toHaveBeenCalledWith(context);
		});

		it('should visit children when visitor method is absent', () => {
			expect(context.accept(new DurationVisitor<string>())).toBeDefined();
		});
	});
});
