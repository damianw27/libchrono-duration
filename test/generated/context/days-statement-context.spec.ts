import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DaysStatementContext } from '$generated/context/days-statement-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

describe('DaysStatementContext', () => {
	describe('#constructor', () => {
		it('should create a context from a valid day statement', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();

			expect(context).toBeInstanceOf(DaysStatementContext);
		});
	});

	describe('#ruleIndex', () => {
		it('should return the days statement rule index', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();

			expect(context.ruleIndex).toBe(DurationParser.RULE_daysStatement);
		});
	});

	describe('#enterRule', () => {
		it('should call the days listener when present', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();
			const listener = new DurationListener();
			listener.enterDaysStatement = jest.fn();

			context.enterRule(listener);

			expect(listener.enterDaysStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no days handler', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();

			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call the days listener when present', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();
			const listener = new DurationListener();
			listener.exitDaysStatement = jest.fn();

			context.exitRule(listener);

			expect(listener.exitDaysStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no days handler', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();

			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#NUMBER', () => {
		it('should return the numeric token', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();

			expect(context.NUMBER().getText()).toBe('10');
		});
	});

	describe('#DAY', () => {
		it('should return the day token', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();

			expect(context.DAY().getText()).toBe('d');
		});
	});

	describe('#accept', () => {
		it('should call the days visitor when present', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitDaysStatement = jest.fn(() => 'days');

			expect(context.accept(visitor)).toBe('days');
			expect(visitor.visitDaysStatement).toHaveBeenCalledWith(context);
		});

		it('should visit children when no days visitor is present', () => {
			const context = DurationGrammarUtils.getParser('10d').daysStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitChildren = jest.fn(() => 'children');

			expect(context.accept(visitor)).toBe('children');
			expect(visitor.visitChildren).toHaveBeenCalledWith(context);
		});
	});
});
