import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { ValueStatementContext } from '$generated/context/value-statement-context';
import { DurationListener } from '$generated/duration-listener';
import { DurationParser } from '$generated/duration-parser';
import DurationVisitor from '$generated/duration-visitor';

describe('ValueStatementContext', () => {
	describe('#constructor', () => {
		it('should create a context from a valid numeric statement', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();

			expect(context).toBeInstanceOf(ValueStatementContext);
		});
	});

	describe('#ruleIndex', () => {
		it('should return the value statement rule index', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();

			expect(context.ruleIndex).toBe(DurationParser.RULE_valueStatement);
		});
	});

	describe('#enterRule', () => {
		it('should call the value listener when present', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();
			const listener = new DurationListener();
			listener.enterValueStatement = jest.fn();

			context.enterRule(listener);

			expect(listener.enterValueStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no value handler', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();

			expect(() => context.enterRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#exitRule', () => {
		it('should call the value listener when present', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();
			const listener = new DurationListener();
			listener.exitValueStatement = jest.fn();

			context.exitRule(listener);

			expect(listener.exitValueStatement).toHaveBeenCalledWith(context);
		});

		it('should do nothing when listener has no value handler', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();

			expect(() => context.exitRule(new DurationListener())).not.toThrow();
		});
	});

	describe('#NUMBER', () => {
		it('should return the numeric token', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();

			expect(context.NUMBER().getText()).toBe('10');
		});
	});

	describe('#accept', () => {
		it('should call the value visitor when present', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitValueStatement = jest.fn(() => 'value');

			expect(context.accept(visitor)).toBe('value');
			expect(visitor.visitValueStatement).toHaveBeenCalledWith(context);
		});

		it('should visit children when no value visitor is present', () => {
			const context = DurationGrammarUtils.getParser('10').valueStatement();
			const visitor = new DurationVisitor<string>();
			visitor.visitChildren = jest.fn(() => 'children');

			expect(context.accept(visitor)).toBe('children');
			expect(visitor.visitChildren).toHaveBeenCalledWith(context);
		});
	});
});
