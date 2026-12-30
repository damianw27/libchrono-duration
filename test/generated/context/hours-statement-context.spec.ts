import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { HoursStatementContext } from '$generated/context/hours-statement-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

describe('HoursStatementContext', () => {
	describe('#constructor', () => {
		it('should create a context from a valid hour statement', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();

			expect(context).toBeInstanceOf(HoursStatementContext);
		});
	});

	describe('#ruleIndex', () => {
		it('should return the hours statement rule index', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();

			expect(context.ruleIndex).toBe(DurationParser.RULE_hoursStatement);
		});
	});

	describe('#enterRule', () => {
		it('should call the hours listener when present', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();
			const listener = new DurationListener();
			listener.enterHoursStatement = jest.fn();

			context.enterRule(listener);

			expect(listener.enterHoursStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no hours handler', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();

			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call the hours listener when present', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();
			const listener = new DurationListener();
			listener.exitHoursStatement = jest.fn();

			context.exitRule(listener);

			expect(listener.exitHoursStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no hours handler', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();

			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#NUMBER', () => {
		it('should return the numeric token', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();

			expect(context.NUMBER().getText()).toBe('10');
		});
	});

	describe('#HOUR', () => {
		it('should return the hour token', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();

			expect(context.HOUR().getText()).toBe('h');
		});
	});

	describe('#accept', () => {
		it('should call the hours visitor when present', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitHoursStatement = jest.fn(() => 'hours');

			expect(context.accept(visitor)).toBe('hours');
			expect(visitor.visitHoursStatement).toHaveBeenCalledWith(context);
		});

		it('should visit children when no hours visitor is present', () => {
			const context = DurationGrammarUtils.getParser('10h').hoursStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitChildren = jest.fn(() => 'children');

			expect(context.accept(visitor)).toBe('children');
			expect(visitor.visitChildren).toHaveBeenCalledWith(context);
		});
	});
});
