import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { WeeksStatementContext } from '$generated/context/weeks-statement-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

describe('WeeksStatementContext', () => {
	describe('#constructor', () => {
		it('should create a context from a valid week statement', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();

			expect(context).toBeInstanceOf(WeeksStatementContext);
		});
	});

	describe('#ruleIndex', () => {
		it('should return the weeks statement rule index', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();

			expect(context.ruleIndex).toBe(DurationParser.RULE_weeksStatement);
		});
	});

	describe('#enterRule', () => {
		it('should call the weeks listener when present', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();
			const listener = new DurationListener();
			listener.enterWeeksStatement = jest.fn();

			context.enterRule(listener);

			expect(listener.enterWeeksStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no weeks handler', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();

			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call the weeks listener when present', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();
			const listener = new DurationListener();
			listener.exitWeeksStatement = jest.fn();

			context.exitRule(listener);

			expect(listener.exitWeeksStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no weeks handler', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();

			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#NUMBER', () => {
		it('should return the numeric token', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();

			expect(context.NUMBER().getText()).toBe('10');
		});
	});

	describe('#WEEK', () => {
		it('should return the week token', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();

			expect(context.WEEK().getText()).toBe('w');
		});
	});

	describe('#accept', () => {
		it('should call the weeks visitor when present', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitWeeksStatement = jest.fn(() => 'weeks');

			expect(context.accept(visitor)).toBe('weeks');
			expect(visitor.visitWeeksStatement).toHaveBeenCalledWith(context);
		});

		it('should visit children when no weeks visitor is present', () => {
			const context = DurationGrammarUtils.getParser('10w').weeksStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitChildren = jest.fn(() => 'children');

			expect(context.accept(visitor)).toBe('children');
			expect(visitor.visitChildren).toHaveBeenCalledWith(context);
		});
	});
});
